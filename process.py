import os
import shutil
from sklearn.model_selection import train_test_split
import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator

# Paths
DATASET_PATH = "/home/gaurav/Desktop/MAJOR/colorimages"
PROCESSED_PATH = os.path.expanduser("processed_data")

# Create folders for train, validation, and test sets
def create_split_folders(classes):
    for split in ['train', 'val', 'test']:
        for class_name in classes:
            os.makedirs(os.path.join(PROCESSED_PATH, split, class_name), exist_ok=True)

# Split dataset into train, validation, and test sets
def split_dataset(dataset_path, processed_path, train_ratio=0.7, val_ratio=0.2, test_ratio=0.1):
    classes = os.listdir(dataset_path)
    create_split_folders(classes)
    
    for class_name in classes:
        class_path = os.path.join(dataset_path, class_name)
        images = os.listdir(class_path)

        train, test = train_test_split(images, test_size=(1 - train_ratio))
        val, test = train_test_split(test, test_size=test_ratio / (val_ratio + test_ratio))

        for img in train:
            shutil.copy(os.path.join(class_path, img), os.path.join(processed_path, 'train', class_name))
        for img in val:
            shutil.copy(os.path.join(class_path, img), os.path.join(processed_path, 'val', class_name))
        for img in test:
            shutil.copy(os.path.join(class_path, img), os.path.join(processed_path, 'test', class_name))

# Data preprocessing and augmentation
def preprocess_images(processed_path, img_size=(224, 224), batch_size=32):
    datagen = ImageDataGenerator(
        rescale=1./255,  # Normalize pixel values
        rotation_range=20,  # Augment: Rotate
        width_shift_range=0.2,  # Augment: Width shift
        height_shift_range=0.2,  # Augment: Height shift
        shear_range=0.2,  # Augment: Shear
        zoom_range=0.2,  # Augment: Zoom
        horizontal_flip=True,  # Augment: Flip
        fill_mode='nearest'  # Fill missing pixels
    )
    
    train_generator = datagen.flow_from_directory(
        os.path.join(processed_path, 'train'),
        target_size=img_size,
        batch_size=batch_size,
        class_mode='categorical'
    )

    val_generator = datagen.flow_from_directory(
        os.path.join(processed_path, 'val'),
        target_size=img_size,
        batch_size=batch_size,
        class_mode='categorical'
    )

    test_generator = datagen.flow_from_directory(
        os.path.join(processed_path, 'test'),
        target_size=img_size,
        batch_size=batch_size,
        class_mode='categorical'
    )

    return train_generator, val_generator, test_generator

# Main script
if __name__ == "__main__":
    # Step 1: Split the dataset
    print("Splitting dataset into train, validation, and test sets...")
    split_dataset(DATASET_PATH, PROCESSED_PATH)
    print("Dataset splitting complete.")

    # Step 2: Preprocess images
    print("Preprocessing images...")
    train_gen, val_gen, test_gen = preprocess_images(PROCESSED_PATH)
    print("Preprocessing complete.")

    # Verify data generators
    print("Class indices:", train_gen.class_indices)
    print(f"Train samples: {train_gen.samples}, Validation samples: {val_gen.samples}, Test samples: {test_gen.samples}")

    # Step 3: Visualize a batch of images (optional)
    import matplotlib.pyplot as plt

    images, labels = next(train_gen)
    plt.figure(figsize=(10, 10))
    for i in range(9):
        plt.subplot(3, 3, i + 1)
        plt.imshow(images[i])
        plt.axis('off')
    plt.show()
