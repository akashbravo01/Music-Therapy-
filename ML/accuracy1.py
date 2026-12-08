import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.preprocessing import LabelEncoder
import matplotlib.pyplot as plt

# Load the dataset
new_df = pd.read_csv('processed_data.csv')

# Display the first few rows to inspect the data
print("First few rows of the dataset:")
print(new_df.head())

# Preprocessing the data (adjust according to your actual data columns)
# Replace 'Yes'/'No' values with 1/0 for categorical variables
new_df = new_df.replace({'Yes': 1, 'No': 0})

# Encode target variable 'Disorder'
le = LabelEncoder()
new_df['Disorder'] = le.fit_transform(new_df['Disorder'])

# Split the data into features (X) and labels (y)
X = new_df.drop('Disorder', axis=1)
y = new_df['Disorder']

# Train-test split for model evaluation (80% train, 20% test)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)

# Train a Random Forest model
rf_model = RandomForestClassifier(random_state=42)
rf_model.fit(X_train, y_train)

# Predict the test set
y_pred = rf_model.predict(X_test)

# Evaluate the model accuracy
accuracy = accuracy_score(y_test, y_pred)
print(f"\nModel Accuracy: {accuracy * 100:.2f}%")

# Classification report and confusion matrix
print("\nClassification Report:")
print(classification_report(y_test, y_pred))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, y_pred))

# Cosine Similarity Example:
# Calculate the cosine similarity between feature vectors
cosine_sim = cosine_similarity(X)

# Example: Getting the similarity between the first two rows of the dataset
print(f"\nCosine Similarity between the first two rows: {cosine_sim[0][1]:.4f}")

# Display the full cosine similarity matrix
print("\nCosine Similarity Matrix (between all rows):")
print(cosine_sim)
