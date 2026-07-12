import os
import joblib
import pandas as pd

from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score,
)


class RandomForestTrainer:

    def __init__(self, input_file):

        self.input_file = input_file

        self.data = None

        self.model = None

    def load_data(self):

        print("Loading Dataset...")

        self.data = pd.read_csv(

            self.input_file

        )

    def prepare_data(self):

        print("Preparing Features...")

        X = self.data.drop(

            columns=["Target", "Date"]

        )

        y = self.data["Target"]

        X_train, X_test, y_train, y_test = train_test_split(

            X,

            y,

            test_size=0.2,

            shuffle=False

        )

        return (

            X_train,

            X_test,

            y_train,

            y_test

        )

    def train_model(self):

        X_train, X_test, y_train, y_test = self.prepare_data()

        print("Training Random Forest Model...")

        self.model = RandomForestRegressor(

            n_estimators=300,

            random_state=42,

            n_jobs=-1

        )

        self.model.fit(

            X_train,

            y_train

        )

        predictions = self.model.predict(

            X_test

        )

        mae = mean_absolute_error(

            y_test,

            predictions

        )

        mse = mean_squared_error(

            y_test,

            predictions

        )

        rmse = mse ** 0.5

        r2 = r2_score(

            y_test,

            predictions

        )

        print("\n========== MODEL EVALUATION ==========")

        print(f"MAE        : {mae:.4f}")

        print(f"RMSE       : {rmse:.4f}")

        print(f"R² Score   : {r2:.4f}")

        print("======================================")

        os.makedirs(

            "saved_models",

            exist_ok=True

        )

        model_path = "saved_models/random_forest.pkl"

        joblib.dump(

            self.model,

            model_path

        )

        print("\nModel saved successfully!")

        print(f"Location: {model_path}")


if __name__ == "__main__":

    trainer = RandomForestTrainer(

        "data/model_data/model_dataset.csv"

    )

    trainer.load_data()

    trainer.train_model()