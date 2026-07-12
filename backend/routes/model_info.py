from flask import Blueprint
from flask import jsonify

from backend.models.model_info import ModelInfo


model_info_bp = Blueprint(

    "model_info",

    __name__

)

model = ModelInfo()


@model_info_bp.route(

    "/model-info",

    methods=["GET"]

)

def model_information():

    return jsonify(

        model.get_info()

    )