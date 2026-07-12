import os
import pandas as pd


class DatasetPreparer:

    def __init__(self, input_file):
        self.input_file = input_file
        self.data = None

    def load_data(self):
        print("Loading feature dataset...")
        self.data = pd.read_csv(self.input_file)

    def create_target(self):
        print("Creating target column...")
        self.data["Target"] = self.data["Close"].shift(-1)
        self.data.dropna(inplace=True)

    def save_dataset(self):

        os.makedirs("data/model_data", exist_ok=True)

        self.data.to_csv(
            "data/model_data/model_dataset.csv",
            index=False
        )

        print("Dataset saved successfully!")


if __name__ == "__main__":

    preparer = DatasetPreparer(
        "data/features/RELIANCE.NS_features.csv"
    )

    preparer.load_data()

    preparer.create_target()

    preparer.save_dataset()        