import tempfile
import unittest
from pathlib import Path

from generate_data import DATASET, generate
from train import CATALOG, EVALUATION, EXPORT, read_json, train


class ModelTests(unittest.TestCase):
    def test_training_reproduces_dataset_predictions_and_metrics(self):
        with tempfile.TemporaryDirectory() as directory:
            dataset = Path(directory) / "preferences.csv"
            export = Path(directory) / "recommendations.json"
            evaluation = Path(directory) / "evaluation.json"
            generate(dataset)
            train(dataset, export, evaluation)
            self.assertEqual(dataset.read_bytes().replace(b"\r\n", b"\n"),
                             DATASET.read_bytes().replace(b"\r\n", b"\n"))
            self.assertEqual(read_json(export), read_json(EXPORT))
            self.assertEqual(read_json(evaluation), read_json(EVALUATION))

    def test_supervised_results_follow_predictions_and_budget(self):
        output = read_json(EXPORT)
        catalog = {product["id"]: product for product in read_json(CATALOG)}
        profiles = output["profiles"]
        self.assertGreaterEqual(len(profiles), 2)
        self.assertGreaterEqual(len({profile["predictedCategory"] for profile in profiles}), 2)
        first_choices = set()
        for profile in profiles:
            ids = profile["productIds"]
            probabilities = profile["probabilities"]
            self.assertEqual(len(ids), len(set(ids)))
            self.assertAlmostEqual(sum(probabilities.values()), 1, places=5)
            self.assertEqual(profile["predictedCategory"], max(probabilities, key=probabilities.get))
            previous_score = 1
            for product_id in ids:
                product = catalog[product_id]
                self.assertLessEqual(product["price"], profile["preferences"]["budgetClp"])
                score = probabilities[product["category"]]
                self.assertLessEqual(score, previous_score)
                previous_score = score
            visible = [key for key in ids if catalog[key]["available"] and catalog[key]["stock"] > 0]
            self.assertGreaterEqual(len(visible), 3)
            first_choices.add(visible[0])
        self.assertGreaterEqual(len(first_choices), 2)
        metrics = read_json(EVALUATION)["supervised"]
        self.assertEqual(sum(map(sum, metrics["confusionMatrix"])), metrics["testRows"])

    def test_cluster_neighbors_are_distinct_and_from_the_same_group(self):
        cluster = read_json(EXPORT)["clusters"]
        products = cluster["products"]
        self.assertEqual(set(products), {product["id"] for product in read_json(CATALOG)})
        self.assertEqual(len({entry["group"] for entry in products.values()}), cluster["k"])
        for product_id, entry in products.items():
            expected = {other_id for other_id, other in products.items()
                        if other_id != product_id and other["group"] == entry["group"]}
            self.assertEqual(set(entry["relatedProductIds"]), expected)
            self.assertEqual(len(entry["relatedProductIds"]), len(expected))


if __name__ == "__main__":
    unittest.main()
