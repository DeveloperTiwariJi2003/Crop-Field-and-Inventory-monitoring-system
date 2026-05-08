import tensorflow as tf
import numpy as np
import matplotlib.pyplot as plt
from tensorflow.keras.preprocessing import image
import os
import json

model = tf.keras.models.load_model("crop_classifier.h5")

img_path = "/home/gaurav/Desktop/MAJOR/sample3.jpg"
img = image.load_img(img_path, target_size=(128, 128))
img_array = image.img_to_array(img) / 255.0
img_array = np.expand_dims(img_array, axis=0) 

predictions = model.predict(img_array)
predicted_class = np.argmax(predictions, axis=1)[0]

class_labels = {
    0: "Apple___Apple_scab",
    1: "Apple___Black_rot",
    2: "Apple___Cedar_apple_rust",
    3: "Apple___healthy",
    4: "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
    5: "Corn_(maize)___Common_rust_",
    6: "Corn_(maize)___healthy",
    7: "Corn_(maize)___Northern_Leaf_Blight",
    8: "Grape___Black_rot",
    9: "Grape___Esca_(Black_Measles)",
    10: "Grape___healthy",
    11: "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
    12: "Potato___Early_blight",
    13: "Potato___Late_blight",
    14: "Tomato___Bacterial_spot",
    15: "Tomato___Late_blight",
    16: "Tomato___Septoria_leaf_spot",
    17: "Tomato___Target_Spot",
    18: "Tomato___Tomato_mosaic_virus"
}


label = class_labels[predicted_class]
crop_name = label.split("___")[0]
status = label.split("___")[1]

new_prediction = {
    "crop": crop_name,
    "status": status
}

json_path = "/home/gaurav/Desktop/MAJOR/warehouse/warehouse-management/public/latest_prediction.json"
os.makedirs(os.path.dirname(json_path), exist_ok=True)

# Read old data if file exists
if os.path.exists(json_path):
    with open(json_path, "r") as f:
        try:
            data = json.load(f)
            if not isinstance(data, list):
                data = [data]
        except json.JSONDecodeError:
            data = []
else:
    data = []

# Append new prediction
data.append(new_prediction)

# Write updated data
with open(json_path, "w") as f:
    json.dump(data, f, indent=2)

plt.figure(figsize=(4, 4))
plt.imshow(img)
plt.title(f"{class_labels[predicted_class]}", fontsize=10, color='blue')
plt.axis("off")
plt.show()

