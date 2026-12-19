import pandas as pd
import joblib
import os

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression

# Load dataset
data = pd.read_csv("dataset.csv")

# Features
X = data["description"]

# Models
models = {}

targets = ["category", "priority", "department"]

for target in targets:

    y = data[target]

    model = Pipeline([
        ("tfidf", TfidfVectorizer(
            lowercase=True,
            ngram_range=(1, 2)
        )),
        ("classifier", LogisticRegression(
            max_iter=1000,
            class_weight="balanced"
        ))
    ])

    model.fit(X, y)

    models[target] = model

    print(f"{target} model trained successfully!")

# Save trained models
os.makedirs("models", exist_ok=True)

joblib.dump(models, "models/complaint_model.pkl")

print("\nAll ML models trained successfully!")
print("Model saved inside models folder.")