import os

from backend.prediction.predictor import Predictor


class BatchPredictionService:

    def __init__(self):

        self.predictor = Predictor()

    def predict_multiple(self, stocks):

        predictions = []

        for stock in stocks:

            feature_file = f"data/features/{stock}_features.csv"

            if not os.path.exists(feature_file):

                predictions.append({

                    "stock": stock,

                    "status": "NOT_FOUND"

                })

                continue

            predicted_price = self.predictor.predict(feature_file)

            predictions.append({

                "stock": stock,

                "predicted_price": round(predicted_price, 2),

                "currency": "INR",

                "status": "SUCCESS"

            })

        return predictions