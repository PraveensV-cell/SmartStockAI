import json
import os


class ModelInfo:

    def __init__(self):

        self.metadata_file = (
            "saved_models/metadata.json"
        )

    def get_info(self):

        if not os.path.exists(self.metadata_file):

            return {

                "error": "Metadata not found"

            }

        with open(

            self.metadata_file,

            "r"

        ) as file:

            return json.load(file)