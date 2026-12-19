import joblib
import os
import sys
import json

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model_path = os.path.join(
    BASE_DIR, "models", "complaint_model.pkl"
)

models = joblib.load(model_path)


def predict_complaint(description):

    results = {}

    for target in ["category", "priority", "department"]:

        model = models[target]

        prediction = model.predict([description])[0]

        probabilities = model.predict_proba([description])[0]

        confidence = round(float(max(probabilities)) * 100, 2)

        results[target] = prediction
        results[target + "_confidence"] = confidence

    return results


if __name__ == "__main__":

    if len(sys.argv) < 2:
        print(json.dumps({"error": "Complaint description is required"}))
        sys.exit(1)

    description = sys.argv[1]

    result = predict_complaint(description)

    print(json.dumps(result))