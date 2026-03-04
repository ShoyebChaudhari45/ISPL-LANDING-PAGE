from PIL import Image
import numpy as np

def remove_white_background(input_path, output_path, threshold=240, feather=10):
    """
    Remove white (and near-white) background from an image.
    - threshold: pixels brighter than this on all channels are considered background
    - feather: how many pixels to anti-alias at edges
    """
    img = Image.open(input_path).convert("RGBA")
    data = np.array(img, dtype=np.float32)

    r, g, b, a = data[:, :, 0], data[:, :, 1], data[:, :, 2], data[:, :, 3]

    # Determine "whiteness": all channels close to 255
    # We also check that the pixel is light AND fairly neutral (not colorful orange/teal)
    brightness = (r + g + b) / 3.0
    max_ch = np.maximum(np.maximum(r, g), b)
    min_ch = np.minimum(np.minimum(r, g), b)
    saturation = (max_ch - min_ch)  # 0 = gray/white, high = colorful

    # Mask: bright AND low saturation -> background
    bg_mask = (brightness > threshold) & (saturation < 30)

    # Build alpha: background -> 0, foreground -> 255
    # Use feathering: within the border zone, blend smoothly
    from scipy.ndimage import distance_transform_edt, binary_erosion

    # Erode the foreground mask to get inner region
    fg_mask = ~bg_mask
    
    # Distance from fg pixels to nearest bg pixel
    dist_from_bg = distance_transform_edt(fg_mask)
    
    # Create smooth alpha: ramp from 0 at bg to 255 at distance >= feather
    alpha_new = np.clip(dist_from_bg / feather * 255, 0, 255).astype(np.uint8)

    # Apply new alpha while preserving existing alpha
    new_alpha = np.minimum(a.astype(np.uint8), alpha_new)
    data[:, :, 3] = new_alpha

    result = Image.fromarray(data.astype(np.uint8), "RGBA")
    result.save(output_path, "PNG")
    print(f"Saved: {output_path}")
    print(f"Image size: {result.size}")
    print(f"Mode: {result.mode}")

if __name__ == "__main__":
    remove_white_background(
        input_path="public/logo.webp",
        output_path="public/logo.png",
        threshold=235,
        feather=8,
    )
    print("Done! Logo saved as public/logo.png with transparent background.")
