import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (accuracy_score, confusion_matrix, 
                           classification_report, precision_recall_curve, 
                           roc_curve, auc)
import pickle

# Load and prepare data
df = pd.read_csv("Book1.csv")
df = df.drop('Record ID', axis=1, errors='ignore')
df = df.replace({'Yes': 1, 'No': 0})

# Encode target
le = LabelEncoder()
df['Disorder'] = le.fit_transform(df['Disorder'])

# Split data
X = df.drop('Disorder', axis=1)
y = df['Disorder']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# Initialize and train model
model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)

# Predictions
y_pred = model.predict(X_test)
y_proba = model.predict_proba(X_test)[:, 1]

# Basic accuracy
accuracy = accuracy_score(y_test, y_pred)
print(f"Model Accuracy: {accuracy:.4f} ({(accuracy*100):.2f}%)")

# Detailed metrics
print("\nDetailed Classification Report:")
print(classification_report(y_test, y_pred))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, y_pred))

# Feature Importance
plt.figure(figsize=(10,6))
pd.Series(model.feature_importances_, index=X.columns).nlargest(10).plot(kind='barh')
plt.title('Top 10 Important Features')
plt.tight_layout()
plt.savefig('feature_importance.png')
print("\nSaved feature importance plot as 'feature_importance.png'")

# ROC Curve (for binary classification)
if len(le.classes_) == 2:
    fpr, tpr, _ = roc_curve(y_test, y_proba)
    roc_auc = auc(fpr, tpr)
    
    plt.figure()
    plt.plot(fpr, tpr, color='darkorange', lw=2, label=f'ROC curve (area = {roc_auc:.2f})')
    plt.plot([0, 1], [0, 1], color='navy', lw=2, linestyle='--')
    plt.xlabel('False Positive Rate')
    plt.ylabel('True Positive Rate')
    plt.title('Receiver Operating Characteristic')
    plt.legend(loc="lower right")
    plt.savefig('roc_curve.png')
    print("Saved ROC curve as 'roc_curve.png'")

# Save model
with open('music_therapy_model.pkl', 'wb') as f:
    pickle.dump(model, f)
print("\nSaved trained model as 'music_therapy_model.pkl'")