import ta


class MomentumIndicators:

    @staticmethod
    def add_rsi(data):

        data["RSI"] = ta.momentum.RSIIndicator(
            close=data["Close"],
            window=14
        
        ).rsi()

        return data

    @staticmethod
    def add_macd(data):

        macd = ta.trend.MACD(close=data["Close"])

        data["MACD"] = macd.macd()

        data["MACD_Signal"] = macd.macd_signal()

        data["MACD_Histogram"] = macd.macd_diff()

        return data