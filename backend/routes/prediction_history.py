from flask import Blueprint
from flask import jsonify

from backend.models.prediction_history_model import PredictionHistoryModel


history_bp = Blueprint(

    "history",

    __name__

)

model = PredictionHistoryModel()


@history_bp.route(

    "/prediction-history",

    methods=["GET"]

)
def history():

    return jsonify(

        model.get_history()

    )


@history_bp.route(

    "/prediction-history/<symbol>",

    methods=["GET"]

)
def stock_history(symbol):

    return jsonify(

        model.get_stock_history(symbol)

    )