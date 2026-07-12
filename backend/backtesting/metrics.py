import numpy as np


class BacktestMetrics:

    @staticmethod
    def calculate(actual, predicted):

        actual = np.array(actual)

        predicted = np.array(predicted)

        mae = np.mean(np.abs(actual - predicted))

        mse = np.mean((actual - predicted) ** 2)

        rmse = np.sqrt(mse)

        mape = np.mean(
            np.abs((actual - predicted) / actual)
        ) * 100

        accuracy = max(0, 100 - mape)

        return {

            "MAE": round(mae, 4),

            "RMSE": round(rmse, 4),

            "MAPE": round(mape, 2),

            "Accuracy": round(accuracy, 2)

        }