import json
import os
from datetime import datetime


class MetadataManager:

    def __init__(self):

        self.file_path = "saved_models/model_metadata.json"

    def save_metadata(self, metadata):

        os.makedirs("saved_models", exist_ok=True)

        with open(self.file_path, "w") as file:

            json.dump(
                metadata,
                file,
                indent=4
            )

        print("Model metadata saved successfully.")

    def load_metadata(self):

        if not os.path.exists(self.file_path):

            return {}

        with open(self.file_path, "r") as file:

            return json.load(file)

    @staticmethod
    def current_time():

        return datetime.now().strftime(
            "%Y-%m-%d %H:%M:%S"
        )