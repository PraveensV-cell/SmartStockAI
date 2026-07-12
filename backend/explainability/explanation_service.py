class ExplanationService:

    @staticmethod
    def generate(feature_importance):

        explanations = []

        if not feature_importance:
            return explanations

        for feature in feature_importance:

            explanations.append({

                "feature": feature["Feature"],

                "importance": round(
                    feature["Importance"] * 100,
                    2
                )

            })

        return explanations