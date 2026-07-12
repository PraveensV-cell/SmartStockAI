import pandas as pd

from ta.momentum import RSIIndicator

from ta.trend import (
    SMAIndicator,
    EMAIndicator,
    MACD
)

from ta.volatility import BollingerBands


class IndicatorService:

    def get_indicators(self, stock):

        file_path = f"data/raw/{stock}.NS.csv"

        df = pd.read_csv(file_path)

        close = df["Close"]

        rsi = RSIIndicator(close).rsi()

        sma = SMAIndicator(close, window=20).sma_indicator()

        ema = EMAIndicator(close, window=20).ema_indicator()

        macd = MACD(close)

        bollinger = BollingerBands(close)

        return {

            "RSI": round(rsi.iloc[-1], 2),

            "SMA20": round(sma.iloc[-1], 2),

            "EMA20": round(ema.iloc[-1], 2),

            "MACD": round(
                macd.macd().iloc[-1],
                2
            ),

            "Signal": round(
                macd.macd_signal().iloc[-1],
                2
            ),

            "UpperBand": round(
                bollinger.bollinger_hband().iloc[-1],
                2
            ),

            "LowerBand": round(
                bollinger.bollinger_lband().iloc[-1],
                2
            )

        }