import os
import numpy as np
import pandas as pd
from backend.indicators.moving_average import MovingAverageIndicators
from backend.indicators.momentum import MomentumIndicators
from backend.indicators.volatility import VolatilityIndicators


class FeatureEngineer:

    def __init__(self, input_file):
        self.input_file = input_file
        self.data = None

    def load_data(self):
        print("Loading processed dataset...")
        self.data = pd.read_csv(self.input_file)

    def create_basic_features(self):

        print("Creating basic features...")

        self.data["Price_Change"] = self.data["Close"] - self.data["Open"]

        self.data["Daily_Return"] = self.data["Close"].pct_change()

        # Log Return
        self.data["Log_Return"] = np.log(
            self.data["Close"] / self.data["Close"].shift(1)
        )

        self.data["High_Low_Range"] = (
            self.data["High"] - self.data["Low"]
        )

        self.data["Open_Close_Range"] = (
            self.data["Close"] - self.data["Open"]
        )

    def create_moving_average_features(self):

        print("Creating Moving Average Indicators...")

        self.data = MovingAverageIndicators.add_sma(self.data)

        self.data = MovingAverageIndicators.add_ema(self.data)

    def create_momentum_features(self):

        print("Creating Momentum Indicators...")

        self.data = MomentumIndicators.add_rsi(self.data)

        self.data = MomentumIndicators.add_macd(self.data)

    def create_volatility_features(self):

        print("Creating Volatility Indicators...")

        self.data = VolatilityIndicators.add_bollinger_bands(self.data)

        self.data = VolatilityIndicators.add_atr(self.data)

    def create_sma_features(self):

        print("Creating SMA features...")

        self.data["SMA_5"] = self.data["Close"].rolling(window=5).mean()

        self.data["SMA_10"] = self.data["Close"].rolling(window=10).mean()

        self.data["SMA_20"] = self.data["Close"].rolling(window=20).mean()

        self.data["SMA_50"] = self.data["Close"].rolling(window=50).mean()

        self.data["SMA_100"] = self.data["Close"].rolling(window=100).mean()

        self.data["SMA_200"] = self.data["Close"].rolling(window=200).mean()

    def save_features(self):

        os.makedirs("data/features", exist_ok=True)

        self.data.to_csv(
            "data/features/RELIANCE.NS_features.csv",
            index=False,
        )

        print("Features saved successfully!")

        print("\nCreated Features:")

        print(self.data.head())



if __name__ == "__main__":

    feature_engineer = FeatureEngineer(
        "data/processed/RELIANCE.NS.csv"
    )

    feature_engineer.load_data()

    feature_engineer.create_basic_features()

    feature_engineer.create_sma_features()

    feature_engineer.create_moving_average_features()

    feature_engineer.create_momentum_features()

    feature_engineer.create_volatility_features()

    feature_engineer.save_features()