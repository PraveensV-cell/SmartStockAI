import pandas as pd


class HistoryService:

    def get_history(self, stock):

        file_path = f"data/raw/{stock}.NS.csv"

        df = pd.read_csv(file_path)

        history = df[["Date", "Close"]].tail(100)

        return history.to_dict(orient="records")