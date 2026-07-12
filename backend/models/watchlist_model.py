from backend.database.mongodb import MongoDB


class WatchlistModel:

    def __init__(self):

        self.db = MongoDB.connect()

        self.collection = self.db["watchlist"]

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

            return False

        self.collection.insert_one(stock)

        return True

    def delete_stock(self, symbol):

        self.collection.delete_one(

            {"symbol": symbol}

        )