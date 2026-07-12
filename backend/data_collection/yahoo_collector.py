import os
import yfinance as yf


def get_stock_data(stock_symbol, period="1y"):

    print(f"\nDownloading data for {stock_symbol}...")

    stock = yf.Ticker(stock_symbol)

    data = stock.history(period=period)

    if data.empty:

        print("No data found!")

        return None

    return data


def save_stock_data(data, stock_symbol):

    folder_path = "data/raw"

    os.makedirs(folder_path, exist_ok=True)

    file_path = os.path.join(

        folder_path,

        f"{stock_symbol}.csv"

    )

    data.to_csv(file_path)

    print("\nData saved successfully!")

    print(f"Location: {file_path}")


if __name__ == "__main__":

    stock_symbol = "RELIANCE.NS"

    stock_data = get_stock_data(stock_symbol)

    if stock_data is not None:

        print(stock_data.head())

        save_stock_data(

            stock_data,

            stock_symbol

        )