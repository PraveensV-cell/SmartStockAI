import os

from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from backend.api.routes import api
from backend.routes.portfolio import portfolio_bp
from backend.routes.prediction_history import history_bp
from backend.routes.model_info import model_info_bp
from backend.utils.logger import logger

load_dotenv()


def create_app():

    app = Flask(__name__)

    CORS(app)

    app.config["JSON_SORT_KEYS"] = False

    app.register_blueprint(api)
    app.register_blueprint(portfolio_bp)
    app.register_blueprint(history_bp)
    app.register_blueprint(model_info_bp)

    @app.errorhandler(Exception)
    def handle_exception(error):

        logger.exception(error)

        return jsonify({

            "success": False,

            "message": "Internal Server Error",

            "error": str(error)

        }), 500

    @app.errorhandler(404)
    def page_not_found(error):

        return jsonify({

            "success": False,

            "message": "Endpoint Not Found"

        }), 404

    @app.errorhandler(405)
    def method_not_allowed(error):

        return jsonify({

            "success": False,

            "message": "Method Not Allowed"

        }), 405

    return app


app = create_app()


if __name__ == "__main__":

    app.run(

        host="0.0.0.0",

        port=int(os.getenv("PORT", 5000)),

        debug=os.getenv("FLASK_DEBUG", "True").lower() == "true"

    )