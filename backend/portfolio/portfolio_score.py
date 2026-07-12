class PortfolioScore:

    @staticmethod
    def calculate(predictions):

        total = 0

        for stock in predictions:

            confidence = stock.get("confidence", 0)

            signal = stock.get("signal", "HOLD")

            if signal == "BUY":

                total += confidence

            elif signal == "HOLD":

                total += confidence * 0.75

            else:

                total += confidence * 0.40

        if len(predictions) == 0:

            return 0

        return round(total / len(predictions), 2)