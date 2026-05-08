import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

# Define the CNN model
def create_model():
    model = keras.Sequential([
        layers.Conv2D(32, (3,3), activation='relu', input_shape=(128, 128, 3)),  # First Convolutional Layer
        layers.MaxPooling2D(2,2),  # Pooling Layer
        
        layers.Conv2D(64, (3,3), activation='relu'),  # Second Conv Layer
        layers.MaxPooling2D(2,2),
        
        layers.Conv2D(128, (3,3), activation='relu'),  # Third Conv Layer
        layers.MaxPooling2D(2,2),
        
        layers.Flatten(),  # Flatten before passing to Dense layers
        layers.Dense(128, activation='relu'),
        layers.Dropout(0.3),  # Prevent overfitting
        layers.Dense(64, activation='relu'),
        layers.Dense(19, activation='softmax')  # Output Layer (change to match number of classes)
    ])

    model.compile(optimizer='adam',
                  loss='categorical_crossentropy',  # Use 'sparse_categorical_crossentropy' if labels are integers
                  metrics=['accuracy'])
    return model

if __name__ == "__main__":
    model = create_model()
    model.summary()
