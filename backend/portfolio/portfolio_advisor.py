class PortfolioAdvisor:

    @staticmethod
    def advise(predictions):

        advice = []

        for stock in predictions:

            signal = stock["signal"]

            if signal == "BUY":

                recommendation = "Increase Position"

            elif signal == "SELL":

                recommendation = "Reduce Exposure"

            else:

                recommendation = "Hold Current Position"

            advice.append({

                "stock": stock["stock"],

                "recommendation": recommendation

            })

        return advice