from backend.database.mongodb import MongoDB
from backend.utils.logger import logger


class PredictionHistoryModel:

    def __init__(self):

        self.db = MongoDB.connect()

        if self.db is None:

            raise ConnectionError(

                "Failed to connect to MongoDB."

            )

        self.collection = self.db["prediction_history"]

    def save_prediction(self, data):

        try:

            self.collection.insert_one(data)

            logger.info(

                "Prediction history saved successfully."

            )

        except Exception as error:

            logger.exception(error)

    def get_history(self):

        try:

            return list(

                self.collection.find(

                    {},

                    {"_id": 0}

                ).sort(

                    "prediction_time",

                    -1

                )

            )

        except Exception as error:

            logger.exception(error)

            return []

    def get_stock_history(self, symbol):

        try:

            return list(

                self.collection.find(

                    {

                        "symbol": symbol

                    },

                    {"_id": 0}

                ).sort(

                    "prediction_time",

                    -1

                )

            )

        except Exception as error:

            logger.exception(error)

            return []