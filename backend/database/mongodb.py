import os

from dotenv import load_dotenv
from pymongo import MongoClient
from backend.utils.logger import logger

load_dotenv()


class MongoDB:

    client = None
    db = None

    @staticmethod
    def connect():

        if MongoDB.db is not None:
            return MongoDB.db

        uri = os.getenv("MONGODB_URI")

        database_name = os.getenv("DATABASE_NAME")

        if not uri:

            raise ValueError(

                "MONGODB_URI not found in .env"

            )

        if not database_name:

            raise ValueError(

                "DATABASE_NAME not found in .env"

            )

        try:

            MongoDB.client = MongoClient(uri)

            MongoDB.db = MongoDB.client[database_name]

            logger.info(

                "MongoDB Connected Successfully"

            )

            return MongoDB.db

        except Exception as error:

            logger.exception(error)

            raise