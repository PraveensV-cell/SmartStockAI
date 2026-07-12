import os
import time
import joblib
import numpy as np
import pandas as pd

from sklearn.ensemble import (
    RandomForestRegressor,
    ExtraTreesRegressor
)

from sklearn.model_selection import train_test_split

from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

from xgboost import XGBRegressor
from lightgbm import LGBMRegressor
from catboost import CatBoostRegressor

from backend.models.metadata_manager import MetadataManager


VERSION = "1.0"


class ModelTrainer:

    def __init__(self, dataset_path):

        self.dataset = pd.read_csv(dataset_path)

        self.models = {}

        self.results = []

        self.metadata_manager = MetadataManager()

    def prepare_data(self):

        X = self.dataset.drop(columns=["Target", "Date"])

        y = self.dataset["Target"]

        X_train, X_test, y_train, y_test = train_test_split(
            X,
            y,
            test_size=0.20,
            shuffle=False
        )

        return X_train, X_test, y_train, y_test

    def initialize_models(self):

        self.models = {

            "Random Forest": RandomForestRegressor(
                n_estimators=300,
                random_state=42,
                n_jobs=-1
            ),

            "Extra Trees": ExtraTreesRegressor(
                n_estimators=300,
                random_state=42,
                n_jobs=-1
            ),

            "XGBoost": XGBRegressor(
                n_estimators=300,
                learning_rate=0.05,
                random_state=42,
                objective="reg:squarederror"
            ),

            "LightGBM": LGBMRegressor(
                n_estimators=300,
                learning_rate=0.05,
                random_state=42
            ),

            "CatBoost": CatBoostRegressor(
                iterations=300,
                learning_rate=0.05,
                random_state=42,
                verbose=False
            )

        }

    def train_all(self):

        X_train, X_test, y_train, y_test = self.prepare_data()

        self.initialize_models()

        os.makedirs("saved_models", exist_ok=True)

        for name, model in self.models.items():

            print(f"\nTraining {name}...")

            # -----------------------------
            # Training
            # -----------------------------
            start_train = time.time()

            model.fit(X_train, y_train)

            training_time = round(
                time.time() - start_train,
                3
            )

            # -----------------------------
            # Prediction
            # -----------------------------
            start_predict = time.time()

            predictions = model.predict(X_test)

            prediction_time = round(
                time.time() - start_predict,
                5
            )

            # -----------------------------
            # Metrics
            # -----------------------------
            mae = mean_absolute_error(
                y_test,
                predictions
            )

            mse = mean_squared_error(
                y_test,
                predictions
            )

            rmse = np.sqrt(mse)

            r2 = r2_score(
                y_test,
                predictions
            )

            # -----------------------------
            # Save Model
            # -----------------------------
            filename = name.lower().replace(" ", "_")

            model_path = (
                f"saved_models/{filename}.pkl"
            )

            joblib.dump(
                model,
                model_path
            )

            model_size = round(
                os.path.getsize(model_path) / 1024,
                2
            )

            print(
                f"{name} model saved successfully "
                f"({model_size} KB)"
            )

            # -----------------------------
            # Store Results
            # -----------------------------
            self.results.append({

                "Model": name,

                "MAE": round(mae, 4),

                "RMSE": round(rmse, 4),

                "R2": round(r2, 4),

                "Training Time (s)": training_time,

                "Prediction Time (s)": prediction_time,

                "Model Size (KB)": model_size

            })

    def show_results(self):

        results = pd.DataFrame(self.results)

        results = results.sort_values(
            by="RMSE"
        )

        results.insert(
            0,
            "Rank",
            range(1, len(results) + 1)
        )

        self.results = results.to_dict(
            orient="records"
        )

        os.makedirs("results", exist_ok=True)

        results.to_csv(
            "results/model_comparison.csv",
            index=False
        )

        print("\n==============================")

        print("MODEL COMPARISON")

        print("==============================")

        print(results)

        print("==============================")

    def save_best_model(self):

        if len(self.results) == 0:

            raise Exception(
                "Train the models first."
            )

        best_model = self.results[0]["Model"]

        filename = best_model.lower().replace(
            " ",
            "_"
        )

        with open(
            "saved_models/best_model.txt",
            "w"
        ) as file:

            file.write(filename)

        metadata = {

            "version": VERSION,

            "best_model": best_model,

            "saved_file": f"{filename}.pkl",

            "dataset": "model_dataset.csv",

            "training_date":
            self.metadata_manager.current_time(),

            "metrics": self.results

        }

        self.metadata_manager.save_metadata(
            metadata
        )

        print("\n==========================")

        print(f"Best Model : {best_model}")

        print(f"Saved As   : {filename}.pkl")

        print("==========================")

    def train(self):

        self.train_all()

        self.show_results()

        self.save_best_model()


if __name__ == "__main__":

    trainer = ModelTrainer(
        "data/model_data/model_dataset.csv"
    )

    trainer.train()