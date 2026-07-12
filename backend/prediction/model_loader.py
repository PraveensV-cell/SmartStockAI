import os
import joblib

from backend.utils.logger import logger


class ModelLoader:

    def __init__(self):

        self.models_directory = "saved_models"

        self.best_model_file = os.path.join(

            self.models_directory,

            "best_model.txt"

        )

    def load_best_model(self):

        if os.path.exists(self.best_model_file):

            with open(

                self.best_model_file,

                "r"

            ) as file:

                model_name = file.read().strip()

            model_path = os.path.join(

                self.models_directory,

                f"{model_name}.pkl"

            )

            if os.path.exists(model_path):

                logger.info(

                    f"Loading Best Model: {model_name}"

                )

                return joblib.load(model_path)

            logger.warning(

                f"Model '{model_name}' not found."

            )

        logger.warning(

            "best_model.txt missing or invalid."

        )

        model_files = [

            file

            for file in os.listdir(

                self.models_directory

            )

            if file.endswith(".pkl")

        ]

        if not model_files:

            raise FileNotFoundError(

                "No trained model (.pkl) found inside saved_models."

            )

        fallback_model = sorted(model_files)[0]

        logger.info(

            f"Loading fallback model: {fallback_model}"

        )

        return joblib.load(

            os.path.join(

                self.models_directory,

                fallback_model

            )

        )


if __name__ == "__main__":

    loader = ModelLoader()

    model = loader.load_best_model()

    print(type(model))