import ta


class VolatilityIndicators:

    @staticmethod
    def add_bollinger_bands(data):

        bb = ta.volatility.BollingerBands(
            close=data["Close"],
            window=20,
            window_dev=2
        )

        data["BB_Upper"] = bb.bollinger_hband()
        data["BB_Middle"] = bb.bollinger_mavg()
        data["BB_Lower"] = bb.bollinger_lband()

        return data

    @staticmethod
    def add_atr(data):

        atr = ta.volatility.AverageTrueRange(
            high=data["High"],
            low=data["Low"],
            close=data["Close"],
            window=14
        )

        data["ATR"] = atr.average_true_range()

        return data