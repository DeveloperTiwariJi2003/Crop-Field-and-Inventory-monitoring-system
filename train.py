import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from model import create_model
from sklearn.utils.class_weight import compute_class_weight
import numpy as np

TRAIN_DIR = r"C:\Users\goura\Downloads\MAJOR\MAJOR\processed_data\train"
VAL_DIR = r"C:\Users\goura\Downloads\MAJOR\MAJOR\processed_data\val"

train_datagen = ImageDataGenerator(
    rescale=1./255, 
    rotation_range=40,  
    width_shift_range=0.3,  
    height_shift_range=0.3,  
    shear_range=0.2,  
    zoom_range=0.3,  
    horizontal_flip=True,  
    fill_mode='nearest'  
)

val_datagen = ImageDataGenerator(rescale=1./255)

train_generator = train_datagen.flow_from_directory(
    TRAIN_DIR,
    target_size=(128, 128),
    batch_size=32,
    class_mode='categorical'
)

val_generator = val_datagen.flow_from_directory(
    VAL_DIR,
    target_size=(128, 128),
    batch_size=32,
    class_mode='categorical'
)

class_indices = train_generator.class_indices  
class_counts = train_generator.classes        

class_weights = compute_class_weight(
    class_weight='balanced',
    classes=np.unique(class_counts),
    y=class_counts
)

class_weights_dict = {i: weight for i, weight in enumerate(class_weights)}

print("Class Weights:", class_weights_dict) 

model = create_model()

history = model.fit(
    train_generator,
    validation_data=val_generator,
    epochs=10,
    class_weight=class_weights_dict 
)

model.save("crop_classifier.h5")
