import pandas as pd


class FeatureImportance:

    def __init__(self, model):

        self.model = model

    def get_feature_importance(self, feature_file):

        if not hasattr(self.model, "feature_importances_"):
            return []

        data = pd.read_csv(feature_file)

        latest = data.tail(1).copy()

        latest.drop(
            columns=["Date", "Target"],
            inplace=True,
            errors="ignore"
        )

        importance = pd.DataFrame({

            "Feature": latest.columns,

            "Importance": self.model.feature_importances_

        })

        importance.sort_values(

            by="Importance",

            ascending=False,

            inplace=True

        )

        return importance.head(5).to_dict(
            orient="records"
        )