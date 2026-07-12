import pandas as pd


class RecommendationService:

    def analyze(self, stock):

        feature_file = f"data/features/{stock}_features.csv"

        data = pd.read_csv(feature_file)

        latest = data.iloc[-1]

        current_price = float(latest["Close"])

        predicted_price = float(latest["Prediction"]) if "Prediction" in latest else current_price

        rsi = float(latest["RSI"])

        sma = float(latest["SMA_20"])

        ema = float(latest["EMA_20"])

        macd = float(latest["MACD"])

        score = 50

        reasons = []

        # RSI
        if rsi < 30:
            score += 15
            reasons.append("RSI indicates oversold conditions.")
        elif rsi > 70:
            score -= 15
            reasons.append("RSI indicates overbought conditions.")

        # SMA
        if current_price > sma:
            score += 10
            reasons.append("Price is above the 20-day SMA.")
        else:
            score -= 10
            reasons.append("Price is below the 20-day SMA.")

        # EMA
        if current_price > ema:
            score += 10
            reasons.append("Price is above the 20-day EMA.")
        else:
            score -= 10
            reasons.append("Price is below the 20-day EMA.")

        # MACD
        if macd > 0:
            score += 10
            reasons.append("MACD shows bullish momentum.")
        else:
            score -= 10
            reasons.append("MACD shows bearish momentum.")

        # Prediction
        if predicted_price > current_price:
            score += 15
            reasons.append("Predicted price is above the current price.")
        else:
            score -= 15
            reasons.append("Predicted price is below the current price.")

        score = max(0, min(score, 100))

        if score >= 70:
            recommendation = "BUY"
        elif score >= 45:
            recommendation = "HOLD"
        else:
            recommendation = "SELL"

        if score >= 70:
            risk = "LOW"
        elif score >= 45:
            risk = "MEDIUM"
        else:
            risk = "HIGH"

        return {
            "recommendation": recommendation,
            "score": score,
            "risk": risk,
            "reasons": reasons
        }