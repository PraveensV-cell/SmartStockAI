class NewsService:

    def get_news(self, stock):

        return [

            {
                "title": f"{stock} gains momentum after strong quarterly results",
                "sentiment": "Positive",
                "time": "15 mins ago",
                "source": "Economic Times"
            },

            {
                "title": f"Analysts remain optimistic about {stock}",
                "sentiment": "Positive",
                "time": "1 hour ago",
                "source": "Moneycontrol"
            },

            {
                "title": f"{stock} trading volume increases significantly",
                "sentiment": "Neutral",
                "time": "2 hours ago",
                "source": "Business Standard"
            }

        ]