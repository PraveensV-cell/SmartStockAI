import time


class MarketCache:

    def __init__(self):

        self.cache = {}

        # Cache duration (seconds)
        self.timeout = 60

    def get(self, key):

        if key not in self.cache:
            return None

        value, timestamp = self.cache[key]

        # Cache expired
        if time.time() - timestamp > self.timeout:

            del self.cache[key]

            return None

        return value

    def set(self, key, value):

        self.cache[key] = (

            value,

            time.time()

        )


# Singleton cache object
market_cache = MarketCache()