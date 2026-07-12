from datetime import datetime


class MarketStatus:

    @staticmethod
    def get_status():

        now = datetime.now()

        if now.weekday() >= 5:

            return "CLOSED"

        opening = now.replace(
            hour=9,
            minute=15,
            second=0
        )

        closing = now.replace(
            hour=15,
            minute=30,
            second=0
        )

        if opening <= now <= closing:

            return "OPEN"

        return "CLOSED"