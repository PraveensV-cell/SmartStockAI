from database.mongodb import MongoDB


class DatabaseSetup:

    @staticmethod
    def initialize():

        db = MongoDB.connect()

        collections = [

            "users",

            "watchlist",

            "portfolio",

            "prediction_history"

        ]

        existing = db.list_collection_names()

        for collection in collections:

            if collection not in existing:

                db.create_collection(collection)

                print(f"✅ Created : {collection}")

            else:

                print(f"✔ Already Exists : {collection}")

        print("\nDatabase Initialization Complete.")


if __name__ == "__main__":

    DatabaseSetup.initialize()