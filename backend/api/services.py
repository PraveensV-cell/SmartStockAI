from datetime import datetime
import os

from backend.prediction.predictor import Predictor
from backend.prediction.forecast import ForecastGenerator

from backend.explainability.feature_importance import (
    FeatureImportance,
)

from backend.explainability.explanation_service import (
    ExplanationService,
)

from backend.models.prediction_history_model import (
    PredictionHistoryModel,
)

from backend.utils.logger import logger


class PredictionService:

    def __init__(self):

        self.predictor = Predictor()

        self.history = PredictionHistoryModel()

    def predict(self, stock):

        logger.info(

            f"Prediction requested for {stock}"

        )

        feature_file = os.path.join(

            "data",

            "features",

            f"{stock}_features.csv"

        )

        if not os.path.exists(feature_file):

            raise FileNotFoundError(

                f"Feature file not found: {feature_file}"

            )

        prediction = self.predictor.predict(

            feature_file

        )

        predicted_price = prediction["price"]

        confidence = prediction["confidence"]

        forecast = ForecastGenerator(

            self.predictor.model

        ).forecast(

            feature_file,

            days=5

        )

        feature_importance = FeatureImportance(

            self.predictor.model

        ).get_feature_importance(

            feature_file

        )

        explanations = ExplanationService.generate(

            feature_importance

        )

        signal = "BUY"

        history_data = {

            "symbol": stock,

            "predicted_price": round(
                predicted_price,
                2
            ),

            "confidence": confidence,

            "signal": signal,

            "model": type(
                self.predictor.model
            ).__name__,

            "prediction_time": datetime.now()

        }

        self.history.save_prediction(

            history_data

        )

        return {

            "stock": stock,

            "predicted_price": round(
                predicted_price,
                2
            ),

            "forecast": forecast,

            "currency": "INR",

            "confidence": confidence,

            "signal": signal,

            "model": type(
                self.predictor.model
            ).__name__,

            "prediction_time": datetime.now().strftime(
                "%Y-%m-%d %H:%M:%S"
            ),

            "explanations": explanations

        }