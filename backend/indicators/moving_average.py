import pandas as pd

class MovingAverageIndicators:

    @staticmethod
    def add_sma(data: pd.DataFrame):

        data["SMA_5"] = data["Close"].rolling(5).mean()
        data["SMA_10"] = data["Close"].rolling(10).mean()
        data["SMA_20"] = data["Close"].rolling(20).mean()
        data["SMA_50"] = data["Close"].rolling(50).mean()
        data["SMA_100"] = data["Close"].rolling(100).mean()
        data["SMA_200"] = data["Close"].rolling(200).mean()

        return data

    @staticmethod
    def add_ema(data: pd.DataFrame):

        data["EMA_5"] = data["Close"].ewm(span=5).mean()
        data["EMA_10"] = data["Close"].ewm(span=10).mean()
        data["EMA_20"] = data["Close"].ewm(span=20).mean()
        data["EMA_50"] = data["Close"].ewm(span=50).mean()
        data["EMA_100"] = data["Close"].ewm(span=100).mean()
        data["EMA_200"] = data["Close"].ewm(span=200).mean()

        return data