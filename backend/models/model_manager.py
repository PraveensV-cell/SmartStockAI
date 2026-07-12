import os
import joblib


class ModelManager:

    def __init__(self):

        self.models_folder = "saved_models"

        self.best_model_file = os.path.join(
            self.models_folder,
            "best_model.txt"
        )

    def get_best_model_name(self):

        if not os.path.exists(self.best_model_file):

            raise FileNotFoundError(
                "best_model.txt not found."
            )

        with open(self.best_model_file, "r") as file:

            return file.read().strip()

    def get_best_model_path(self):

        model_name = self.get_best_model_name()

        return os.path.join(
            self.models_folder,
            f"{model_name}.pkl"
        )

    def load_best_model(self):

        model_path = self.get_best_model_path()

        if not os.path.exists(model_path):

            raise FileNotFoundError(
                f"{model_path} not found."
            )

        print(f"Loading Model : {model_path}")

        return joblib.load(model_path)

    def list_models(self):

        models = []

        for file in os.listdir(self.models_folder):

            if file.endswith(".pkl"):

                models.append(file)

        return models
    
if __name__ == "__main__":

    manager = ModelManager()

    print(manager.get_best_model_name())

    print(manager.list_models())

    model = manager.load_best_model()

    print(type(model))    