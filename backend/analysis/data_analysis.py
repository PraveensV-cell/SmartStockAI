import pandas as pd

df = pd.read_csv("data/raw/RELIANCE.NS.csv")

print("=" * 50)
print("First 5 Rows")
print("=" * 50)

print(df.head())

print("\n")

print("=" * 50)
print("Dataset Information")
print("=" * 50)

print(df.info())

print("\n")

print("=" * 50)
print("Missing Values")
print("=" * 50)

print(df.isnull().sum())

print("\n")

print("=" * 50)
print("Statistical Summary")
print("=" * 50)

print(df.describe())