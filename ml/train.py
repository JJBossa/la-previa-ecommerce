"""Entrena los dos modelos y exporta predicciones, vecinos y métricas para la demo."""

import csv
import json
import re
from collections import Counter

import numpy as np
import sklearn
from sklearn.cluster import KMeans
from sklearn.ensemble import RandomForestClassifier
from sklearn.feature_extraction import DictVectorizer
from sklearn.metrics import accuracy_score, confusion_matrix, f1_score, silhouette_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.dummy import DummyClassifier
from threadpoolctl import threadpool_limits

from generate_data import DATASET, FEATURES, ROOT, SEED

CATALOG = ROOT.parent / "src" / "data" / "products.json"
EXPORT = ROOT.parent / "src" / "data" / "recommendations.json"
EVALUATION = ROOT / "artifacts" / "evaluation.json"


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes((json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode("utf-8"))


def supervised(catalog, dataset):
    with dataset.open(encoding="utf-8", newline="") as source:
        observations = list(csv.DictReader(source))
    inputs = [{field: row[field] if field == "packaging" else int(row[field])
               for field in FEATURES} for row in observations]
    target = [row["chosenCategory"] for row in observations]
    x_train, x_test, y_train, y_test = train_test_split(
        inputs, target, test_size=.25, stratify=target, random_state=SEED,
    )
    model = make_pipeline(
        DictVectorizer(sparse=False),
        RandomForestClassifier(n_estimators=120, max_depth=8, min_samples_leaf=8, random_state=SEED, n_jobs=1),
    )
    model.fit(x_train, y_train)
    predicted = model.predict(x_test)
    baseline = DummyClassifier(strategy="most_frequent").fit(np.zeros((len(x_train), 1)), y_train)
    classes = model.classes_.tolist()
    profiles = []
    for profile in read_json(ROOT / "data" / "profiles.json"):
        preferences = profile["preferences"]
        scores = dict(zip(classes, model.predict_proba([preferences])[0].tolist()))
        predicted_category = str(model.predict([preferences])[0])
        eligible = [product for product in catalog if product["price"] <= preferences["budgetClp"]]
        ranked = sorted(eligible, key=lambda product: (-scores[product["category"]], product["price"], product["id"]))
        profiles.append({
            **profile,
            "predictedCategory": predicted_category,
            "probabilities": {category: round(score, 6) for category, score in scores.items()},
            "productIds": [item["id"] for item in ranked],
        })
    return profiles, {
        "trainingRows": len(x_train), "testRows": len(x_test), "classes": classes,
        "trainingSupport": dict(sorted(Counter(y_train).items())),
        "testSupport": dict(sorted(Counter(y_test).items())),
        "accuracy": round(accuracy_score(y_test, predicted), 6),
        "macroF1": round(f1_score(y_test, predicted, average="macro"), 6),
        "baselineAccuracy": round(baseline.score(np.zeros((len(x_test), 1)), y_test), 6),
        "confusionMatrix": confusion_matrix(y_test, predicted, labels=classes).tolist(),
    }


def volume_ml(product):
    match = re.search(r"(\d+)\s+ml\s*$", product["format"], flags=re.IGNORECASE)
    if match is None or int(match[1]) <= 0:
        raise ValueError(f"Volumen inválido para {product['id']}")
    return int(match[1])


def clustered(catalog):
    numeric = [[product["price"], volume_ml(product)] for product in catalog]
    categories = [[product["category"]] for product in catalog]
    samples = np.column_stack((
        StandardScaler().fit_transform(numeric),
        .7 * OneHotEncoder(sparse_output=False).fit_transform(categories),
    ))
    candidates = []
    evaluated = []
    for k in range(2, min(5, len(catalog) - 1) + 1):
        model = KMeans(n_clusters=k, n_init=30, random_state=SEED)
        labels = model.fit_predict(samples)
        sizes = np.bincount(labels, minlength=k)
        score = silhouette_score(samples, labels) if np.count_nonzero(sizes) > 1 else None
        eligible = score is not None and sizes.min() >= 2
        evaluated.append({
            "k": k, "silhouette": round(score, 6) if score is not None else None,
            "sizes": sorted(sizes.tolist()), "eligible": bool(eligible),
        })
        if eligible:
            candidates.append((score, k, labels))
    if not candidates:
        raise ValueError("No hay particiones comparables con al menos dos productos por grupo.")
    score, k, labels = max(candidates, key=lambda candidate: (candidate[0], -candidate[1]))
    products = {}
    groups = []
    for group in range(k):
        members = [int(index) for index in np.flatnonzero(labels == group)]
        groups.append({
            "group": group,
            "productIds": [catalog[index]["id"] for index in members],
            "categoryCounts": dict(sorted(Counter(catalog[index]["category"] for index in members).items())),
            "averagePriceClp": round(float(np.mean([numeric[index][0] for index in members])), 2),
            "averageVolumeMl": round(float(np.mean([numeric[index][1] for index in members])), 2),
        })
        for index in members:
            neighbors = sorted(
                (other for other in members if other != index),
                key=lambda other: (float(np.linalg.norm(samples[index] - samples[other])), catalog[other]["id"]),
            )
            products[catalog[index]["id"]] = {
                "group": group, "relatedProductIds": [catalog[other]["id"] for other in neighbors],
            }
    return {"k": k, "products": products}, {
        "candidateScores": evaluated, "selectedK": k, "silhouette": round(score, 6), "groups": groups,
    }


def train(dataset=DATASET, export=EXPORT, evaluation=EVALUATION):
    catalog = read_json(CATALOG)
    if len({product["id"] for product in catalog}) != len(catalog):
        raise ValueError("El catálogo contiene identificadores duplicados.")
    with threadpool_limits(limits=1):
        profiles, classification = supervised(catalog, dataset)
        clusters, clustering = clustered(catalog)
    write_json(export, {"version": 1, "seed": SEED, "profiles": profiles, "clusters": clusters})
    write_json(evaluation, {
        "seed": SEED, "scikitLearn": sklearn.__version__, "synthetic": True,
        "supervised": classification, "clustering": clustering,
    })


if __name__ == "__main__":
    train()
    print(f"Recomendaciones: {EXPORT}\nMétricas: {EVALUATION}")
