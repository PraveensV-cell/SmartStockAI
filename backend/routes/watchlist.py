from flask import Blueprint, jsonify, request

from backend.models.watchlist_model import WatchlistModel

watchlist_bp = Blueprint(

    "watchlist",

    __name__

)

model = WatchlistModel()


@watchlist_bp.route(

    "/watchlist",

    methods=["GET"]

)

def get_watchlist():

    return jsonify(

        model.get_all()

    )


@watchlist_bp.route(

    "/watchlist",

    methods=["POST"]

)

def add_stock():

    stock = request.json

    success = model.add_stock(stock)

    if success:

        return jsonify({

            "message": "Stock Added"

        }), 201

    return jsonify({

        "message": "Stock Already Exists"

    }), 409