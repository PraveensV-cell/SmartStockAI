import os
import pandas as pd


class DataPreprocessor:

    def __init__(self, input_file):
        self.input_file = input_file
        self.data = None

    def load_data(self):
        print("Loading dataset...")
        self.data = pd.read_csv(self.input_file)

    def clean_data(self):

        print("Cleaning dataset...")

        self.data.drop_duplicates(inplace=True)

        self.data.dropna(inplace=True)

        self.data["Date"] = pd.to_datetime(self.data["Date"])

        self.data.sort_values("Date", inplace=True)
        
        self.data.reset_index(drop=True, inplace=True)

    def save_data(self, output_file):

        os.makedirs("data/processed", exist_ok=True)

        self.data.to_csv(output_file, index=False)

        print(f"Processed data saved to:\n{output_file}")


if __name__ == "__main__":

    processor = DataPreprocessor(
        "data/raw/RELIANCE.NS.csv"
    )

    processor.load_data()

    processor.clean_data()

    processor.save_data(
        "data/processed/RELIANCE.NS.csv"
    )