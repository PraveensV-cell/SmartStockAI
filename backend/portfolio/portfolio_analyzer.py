from backend.api.services import PredictionService
from backend.portfolio.portfolio_score import PortfolioScore
from backend.portfolio.portfolio_advisor import PortfolioAdvisor


class PortfolioAnalyzer:

    def __init__(self):

        self.prediction_service = PredictionService()

    def analyze(self, stocks):

        predictions = []

        for stock in stocks:

            prediction = self.prediction_service.predict(stock)

            predictions.append(prediction)

        score = PortfolioScore.calculate(predictions)

        advice = PortfolioAdvisor.advise(predictions)

        return {

            "portfolio_score": score,

            "portfolio_size": len(predictions),

            "predictions": predictions,

            "recommendations": advice

        }