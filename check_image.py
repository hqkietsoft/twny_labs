from PIL import Image
import numpy as np

img = Image.open('images/girl.jpg')
arr = np.array(img)
print("Image size:", img.size)

# Let's print the unique colors in the top-left 20x20 block
block = arr[:20, :20, :3]
unique_colors = np.unique(block.reshape(-1, 3), axis=0)
print("Unique colors in top-left 20x20:", len(unique_colors))
print("Some colors:", unique_colors[:20])
