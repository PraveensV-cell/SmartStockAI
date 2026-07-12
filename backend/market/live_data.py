import yfinance as yf
from datetime import datetime

from backend.market.cache import market_cache


class LiveMarketData:

    @staticmethod
    def get_stock(symbol):

        # -----------------------------
        # Check Cache
        # -----------------------------
        cached = market_cache.get(symbol)

        if cached is not None:

            print(f"[CACHE] Returning cached data for {symbol}")

            return cached

        try:

            ticker = yf.Ticker(symbol)

            history = ticker.history(period="2d")

            if history.empty:

                return {

                    "success": False,

                    "message": "No market data available.",

                    "symbol": symbol

                }

            if len(history) < 2:

                return {

                    "success": False,

                    "message": "Not enough historical data.",

                    "symbol": symbol

                }

            latest = history.iloc[-1]

            previous = history.iloc[-2]

            latest_close = latest["Close"]

            previous_close = previous["Close"]

            change = latest_close - previous_close

            change_percent = (

                change / previous_close

            ) * 100

            result = {

                "success": True,

                "symbol": symbol,

                "price": round(float(latest_close), 2),

                "open": round(float(latest["Open"]), 2),

                "high": round(float(latest["High"]), 2),

                "low": round(float(latest["Low"]), 2),

                "volume": int(latest["Volume"]),

                "previous_close": round(float(previous_close), 2),

                "change": round(float(change), 2),

                "change_percent": round(float(change_percent), 2),

                "currency": "INR",

                "last_updated": datetime.now().strftime(
                    "%Y-%m-%d %H:%M:%S"
                )

            }

            market_cache.set(symbol, result)

            return result

        except Exception as error:

            print(error)

            return {

                "success": False,

                "symbol": symbol,

                "message": str(error)

            }