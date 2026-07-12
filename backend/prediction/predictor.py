import os
import pandas as pd

from backend.prediction.model_loader import ModelLoader
from backend.prediction.confidence import ConfidenceCalculator
from backend.utils.logger import logger


class Predictor:

    def __init__(self):

        self.loader = ModelLoader()

        self.model = self.loader.load_best_model()

        logger.info(

            f"Model Loaded Successfully: "

            f"{type(self.model).__name__}"

        )

    def load_features(self, feature_file):

        if not os.path.exists(feature_file):

            logger.error(

                f"Feature file not found: {feature_file}"

            )

            raise FileNotFoundError(

                f"{feature_file} not found."

            )

        data = pd.read_csv(feature_file)

        latest_data = data.tail(1).copy()

        columns_to_drop = [

            "Date",

            "Target"

        ]

        latest_data.drop(

            columns=columns_to_drop,

            inplace=True,

            errors="ignore"

        )

        logger.info(

            f"Feature file loaded successfully: "

            f"{feature_file}"

        )

        return latest_data

    def predict(self, feature_file):

        try:

            logger.info(

                "Prediction process started."

            )

            latest_data = self.load_features(

                feature_file

            )

            prediction = self.model.predict(

                latest_data

            )

            logger.info(

                f"Prediction Generated: "

                f"{round(float(prediction[0]), 2)}"

            )

            confidence = ConfidenceCalculator.calculate(

                self.model,

                latest_data

            )

            logger.info(

                f"Confidence Score: "

                f"{confidence}%"

            )

            logger.info(

                "Prediction completed successfully."

            )

            return {

                "price": float(prediction[0]),

                "confidence": confidence

            }

        except Exception as error:

            logger.exception(

                f"Prediction Failed: {error}"

            )

            raise


if __name__ == "__main__":

    predictor = Predictor()

    result = predictor.predict(

        "data/features/RELIANCE.NS_features.csv"

    )

    print("\n==============================")

    print("Tomorrow's Predicted Price")

    print("==============================")

    print(f"Predicted Price : ₹ {result['price']:.2f}")

    print(f"Confidence      : {result['confidence']}%")

    print("==============================")