import pandas as pd


class ForecastGenerator:

    def __init__(self, model):

        self.model = model

    def forecast(self, feature_file, days=5):

        data = pd.read_csv(feature_file)

        latest = data.tail(1).copy()

        latest.drop(
            columns=["Date", "Target"],
            inplace=True,
            errors="ignore"
        )

        current = latest.copy()

        forecasts = []

        for day in range(days):

            prediction = float(
                self.model.predict(current)[0]
            )

            forecasts.append({

                "day": day + 1,

                "predicted_price": round(
                    prediction,
                    2
                )

            })

            if "Close" in current.columns:

                current.loc[:, "Close"] = prediction

        return forecasts