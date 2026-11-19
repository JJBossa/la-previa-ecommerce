"""Genera elecciones ficticias a partir de preferencias, sin utilizar datos de clientes."""

import csv
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent
SEED = 42
DATASET = ROOT / "data" / "preferences.csv"
FEATURES = ("budgetClp", "fruit", "roast", "freshness", "mixing", "packaging")
CLASSES = ("cervezas", "destilados", "sin-alcohol", "vinos")


def generate(path=DATASET, count=1800):
    rng = np.random.default_rng(SEED)
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as output:
        writer = csv.writer(output, lineterminator="\n")
        writer.writerow((*FEATURES, "chosenCategory"))
        for _ in range(count):
            budget = int(rng.integers(1500, 16001))
            ratings = rng.integers(1, 6, size=4)
            fruit, roast, freshness, mixing = (ratings - 3) / 2
            packaging = rng.choice(["lata", "botella", "indiferente"])
            capacity = (budget - 7500) / 6000
            can = packaging == "lata"
            bottle = packaging == "botella"
            utility = np.array([
                1.45 * roast + .35 * freshness + .45 * can - .45 * capacity,
                1.60 * mixing + .85 * capacity + .35 * bottle,
                1.30 * freshness + .65 * fruit + .35 * can - .45 * capacity,
                1.40 * fruit - .40 * mixing + .40 * bottle + .45 * capacity,
            ])
            chosen = CLASSES[int(np.argmax(utility + rng.gumbel(0, .55, size=4)))]
            writer.writerow((budget, *ratings, packaging, chosen))


if __name__ == "__main__":
    generate()
    print(f"Dataset sintético generado en {DATASET}")
