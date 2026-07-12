from backend.database.mongodb import MongoDB


class PortfolioModel:

    def __init__(self):

        self.db = MongoDB.connect()

        self.collection = self.db["portfolio"]

    def get_all(self):

        return list(

            self.collection.find(

                {},

                {"_id": 0}

            )

        )

    def add_stock(self, stock):

        existing = self.collection.find_one(

            {"symbol": stock["symbol"]}

        )

        if existing:

            self.collection.update_one(

                {"symbol": stock["symbol"]},

                {

                    "$inc": {

                        "quantity": stock["quantity"]

                    }

                }

            )

            return

        self.collection.insert_one(stock)

    def delete_stock(self, symbol):

        self.collection.delete_one(

            {

                "symbol": symbol

            }

        )

    def update_quantity(

        self,

        symbol,

        quantity

    ):

        self.collection.update_one(

            {

                "symbol": symbol

            },

            {

                "$set": {

                    "quantity": quantity

                }

            }

        )    