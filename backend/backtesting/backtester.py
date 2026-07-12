import pandas as pd

from backend.prediction.model_loader import ModelLoader
from backend.backtesting.metrics import BacktestMetrics


class BackTester:

    def __init__(self):

        loader = ModelLoader()

        self.model = loader.load_best_model()

    def evaluate(self, dataset):

        data = pd.read_csv(dataset)

        X = data.drop(
            columns=["Date", "Target"],
            errors="ignore"
        )

        y = data["Target"]

        predictions = self.model.predict(X)

        metrics = BacktestMetrics.calculate(
            y,
            predictions
        )

        return {

            "metrics": metrics,

            "actual": y.tail(20).tolist(),

            "predicted": predictions[-20:].tolist()

        }