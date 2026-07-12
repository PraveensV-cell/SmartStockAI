import numpy as np


class ConfidenceCalculator:

    @staticmethod
    def calculate(model, latest_data):

        if hasattr(model, "estimators_"):

            predictions = [
                tree.predict(latest_data)[0]
                for tree in model.estimators_
            ]

            std = np.std(predictions)

            confidence = max(
                50.0,
                100.0 - std
            )

            confidence = min(confidence, 100.0)

            return round(confidence, 2)

        return 90.0