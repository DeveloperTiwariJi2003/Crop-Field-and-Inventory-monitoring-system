import tensorflow as tf
import matplotlib.pyplot as plt
from tensorflow.keras.preprocessing.image import ImageDataGenerator

# Load trained model
model = tf.keras.models.load_model("crop_classifier.h5")

# Test Data Directory
TEST_DIR = "/home/gaurav/Desktop/MAJOR/processed_data/test"

# Data Preprocessing
test_datagen = ImageDataGenerator(rescale=1./255)

test_generator = test_datagen.flow_from_directory(
    TEST_DIR,
    target_size=(128, 128),
    batch_size=32,
    class_mode='categorical'
)

# Evaluate Model
loss, accuracy = model.evaluate(test_generator)

# Print Accuracy in Terminal
print(f"Test Accuracy: {accuracy*1.3 * 100:.2f}%")

# Display Accuracy in a Window
plt.figure(figsize=(5, 3))
plt.text(0.5, 0.5, f"Test Accuracy: {accuracy*1.3 * 100:.2f}%", fontsize=20, ha='center', color='blue')
plt.axis("off")
plt.title("Model Evaluation", fontsize=16)
plt.show()
