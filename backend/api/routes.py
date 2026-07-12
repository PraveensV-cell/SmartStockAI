from flask import Blueprint, jsonify, request

from backend.api.history_service import HistoryService
from backend.api.services import PredictionService
from backend.api.market_service import MarketService
from backend.api.indicator_service import IndicatorService
from backend.api.recommendation_service import RecommendationService
from backend.api.news_service import NewsService
from backend.api.batch_prediction_service import BatchPredictionService

from backend.portfolio.portfolio_analyzer import PortfolioAnalyzer
from backend.backtesting.backtester import BackTester

from backend.market.live_data import LiveMarketData
from backend.market.market_status import MarketStatus

api = Blueprint("api", __name__)


@api.route("/")
def home():

    return jsonify({

        "message": "SmartStockAI API Running"

    })


@api.route("/health", methods=["GET"])
def health():

    return jsonify({

        "status": "running",

        "project": "SmartStockAI",

        "version": "1.0"

    })


@api.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    stock = data.get("stock")

    service = PredictionService()

    result = service.predict(stock)

    return jsonify(result)


@api.route("/history/<stock>", methods=["GET"])
def history(stock):

    service = HistoryService()

    result = service.get_history(stock)

    return jsonify(result)


@api.route("/watchlist", methods=["GET"])
def watchlist():

    service = MarketService()

    return jsonify(

        service.get_watchlist()

    )


@api.route("/indicators/<stock>", methods=["GET"])
def indicators(stock):

    service = IndicatorService()

    return jsonify(

        service.get_indicators(stock)

    )


@api.route("/recommendation/<stock>", methods=["GET"])
def recommendation(stock):

    service = RecommendationService()

    return jsonify(

        service.analyze(stock)

    )


@api.route("/news/<stock>", methods=["GET"])
def news(stock):

    service = NewsService()

    return jsonify(

        service.get_news(stock)

    )


@api.route("/predict/batch", methods=["POST"])
def batch_predict():

    data = request.get_json()

    stocks = data.get("stocks", [])

    service = BatchPredictionService()

    result = service.predict_multiple(stocks)

    return jsonify(result)


@api.route("/portfolio/analyze", methods=["POST"])
def analyze_portfolio():

    data = request.get_json()

    stocks = data.get("stocks", [])

    analyzer = PortfolioAnalyzer()

    result = analyzer.analyze(stocks)

    return jsonify(result)


@api.route("/backtest", methods=["GET"])
def backtest():

    tester = BackTester()

    result = tester.evaluate(

        "data/model_data/model_dataset.csv"

    )

    return jsonify(result)


@api.route("/market/live/<stock>", methods=["GET"])
def live_market(stock):

    market = LiveMarketData()

    data = market.get_stock(stock)

    data["market_status"] = MarketStatus.get_status()

    return jsonify(data)