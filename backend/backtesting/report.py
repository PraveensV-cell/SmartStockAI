import pandas as pd


class BacktestReport:

    @staticmethod
    def generate(actual, predicted):

        report = pd.DataFrame({

            "Actual": actual,

            "Predicted": predicted

        })

        report["Error"] = (

            report["Actual"]

            - report["Predicted"]

        ).abs()

        return report