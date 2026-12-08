
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from imblearn.over_sampling import SMOTE
from collections import Counter
import warnings
import pickle
import os

warnings.filterwarnings("ignore")

# =====================================
# PROJECT PATHS
# =====================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATASET_PATH = os.path.join(BASE_DIR, "Book1.csv")
MODEL_PATH = os.path.join(BASE_DIR, "rfc_model.pkl")

# =====================================
# LOAD DATASET
# =====================================

print("Loading Music Therapy dataset...")

df = pd.read_csv(DATASET_PATH)

df = df.drop("Record ID", axis=1)
df = df.replace({"Yes": 1, "No": 0})

le = LabelEncoder()
df["Disorder"] = le.fit_transform(df["Disorder"])

X = df.drop("Disorder", axis=1)
y = df["Disorder"]

# =====================================
# TRAIN TEST SPLIT
# =====================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    shuffle=True,
    stratify=y
)

# =====================================
# SMOTE
# =====================================

print("Applying SMOTE...")

smote = SMOTE(
    sampling_strategy="auto",
    random_state=42
)

X_train_resampled, y_train_resampled = smote.fit_resample(
    X_train,
    y_train
)

print("Original Class Distribution:", Counter(y_train))
print("Resampled Class Distribution:", Counter(y_train_resampled))

# =====================================
# RANDOM FOREST TRAINING
# =====================================

print("Training Random Forest model...")

rfc = RandomForestClassifier()
rfc.fit(X_train_resampled, y_train_resampled)

# =====================================
# SAVE MODEL
# =====================================

print("Saving trained model...")

with open(MODEL_PATH, "wb") as model_file:
    pickle.dump(rfc, model_file)

# =====================================
# LOAD MODEL
# =====================================

with open(MODEL_PATH, "rb") as model_file:
    rfc_model_loaded = pickle.load(model_file)

print("Random Forest model loaded successfully!")

# =====================================
# SYMPTOM MAPPING
# =====================================

symptoms = X.columns.values

symptom_index = {}

for index, value in enumerate(symptoms):
    symptom = " ".join(
        [i.capitalize() for i in value.split("_")]
    )
    symptom_index[symptom] = index

data_dict = {
    "symptom_index": symptom_index,
    "predictions_classes": le.classes_
}

# =====================================
# DISEASE PREDICTION
# =====================================

def predictDisease(symptoms):

    input_data = [0] * len(data_dict["symptom_index"])

    for symptom in symptoms:

        symptom_parts = symptom.split(",")

        for s in symptom_parts:

            s = s.strip()

            if s not in data_dict["symptom_index"]:
                raise ValueError(f"Unknown symptom: {s}")

            index = data_dict["symptom_index"][s]
            input_data[index] = 1

    input_data = np.array(input_data).reshape(1, -1)

    rfc_prediction = data_dict["predictions_classes"][
        rfc_model_loaded.predict(input_data)[0]
    ]

    rfc_prediction_prob = rfc_model_loaded.predict_proba(
        input_data
    )[0]

    return rfc_prediction, rfc_prediction_prob

# =====================================
# FLASK APPLICATION
# =====================================

app = Flask(__name__)

CORS(app)

@app.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.get_json()

        if not data or "symptoms" not in data:
            return jsonify({
                "error": "Symptoms are required"
            }), 400

        symptoms = data["symptoms"]

        if not isinstance(symptoms, list) or not symptoms:
            return jsonify({
                "error": "Symptoms must be a non-empty list"
            }), 400

        prediction_rfc, prediction_prob_rfc = predictDisease(
            symptoms
        )

        return jsonify({
            "disorder_rfc": prediction_rfc
        })

    except ValueError as error:

        return jsonify({
            "error": str(error)
        }), 400

    except Exception as error:

        print("Prediction Error:", error)

        return jsonify({
            "error": "Internal server error"
        }), 500

# =====================================
# START SERVER
# =====================================

if __name__ == "__main__":

    print("\n================================")
    print("       MUSIC THERAPY ML")
    print("================================")
    print("Flask is running...")
    print("Dataset:", DATASET_PATH)
    print("Model:", MODEL_PATH)
    print("API: http://127.0.0.1:3300/predict")
    print("================================\n")

    app.run(
        host="127.0.0.1",
        port=3300,
        debug=False 
    )
