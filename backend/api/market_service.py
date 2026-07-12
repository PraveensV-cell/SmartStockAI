import os
import pandas as pd


class MarketService:

    def get_watchlist(self):

        stocks = [
            "RELIANCE",
            "TCS",
            "INFY",
            "HDFCBANK",
            "ICICIBANK",
            "SBIN",
            "LT"
        ]

        result = []

        for stock in stocks:

            file_path = f"data/raw/{stock}.NS.csv"

            if not os.path.exists(file_path):
                continue

            df = pd.read_csv(file_path)

            latest = df.iloc[-1]
            previous = df.iloc[-2]

            change = latest["Close"] - previous["Close"]

            change_percent = (
                change / previous["Close"]
            ) * 100

            result.append({

                "symbol": stock,

                "price": round(float(latest["Close"]),2),

                "change": round(change_percent,2),

                "trend":
                    "up"
                    if change_percent >=0
                    else "down"

            })

        return result