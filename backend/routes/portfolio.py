from flask import Blueprint
from flask import jsonify
from flask import request

from backend.models.portfolio_model import PortfolioModel


portfolio_bp = Blueprint(

    "portfolio",

    __name__

)

model = PortfolioModel()


# ---------------------------------
# Get Portfolio
# ---------------------------------

@portfolio_bp.route(

    "/portfolio",

    methods=["GET"]

)

def get_portfolio():

    return jsonify(

        model.get_all()

    )


# ---------------------------------
# Add Stock
# ---------------------------------

@portfolio_bp.route(

    "/portfolio",

    methods=["POST"]

)

def add_stock():

    data = request.json

    required = [

        "symbol",

        "quantity",

        "buy_price"

    ]

    for field in required:

        if field not in data:

            return jsonify({

                "error": f"{field} is required"

            }), 400

    model.add_stock(data)

    return jsonify({

        "message": "Stock Added Successfully"

    })


# ---------------------------------
# Delete Stock
# ---------------------------------

@portfolio_bp.route(

    "/portfolio/<symbol>",

    methods=["DELETE"]

)

def delete_stock(symbol):

    model.delete_stock(symbol)

    return jsonify({

        "message": "Deleted Successfully"

    })

@portfolio_bp.route(

    "/portfolio/<symbol>",

    methods=["PUT"]

)

def update_stock(symbol):

    data = request.json

    quantity = data.get("quantity")

    if quantity is None:

        return jsonify({

            "error": "Quantity Required"

        }),400

    model.update_quantity(

        symbol,

        quantity

    )

    return jsonify({

        "message":"Quantity Updated"

    })