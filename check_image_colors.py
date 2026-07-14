from PIL import Image
import numpy as np

img = Image.open('images/men.jpg')
arr = np.array(img)
# Let's count colors in the corner 200x200
corner = arr[:200, :200, :3]
flat = corner.reshape(-1, 3)

# Find unique colors and their counts
unique_colors, counts = np.unique(flat, axis=0, return_counts=True)
# Sort by count
sorted_indices = np.argsort(-counts)

print("Top 10 most common colors in the 200x200 corner:")
for i in range(10):
    idx = sorted_indices[i]
    print(f"Color: {unique_colors[idx]} Count: {counts[idx]}")
