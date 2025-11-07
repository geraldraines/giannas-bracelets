#!/usr/bin/env python3
"""
Professional image enhancement script for bracelet product photos.
Enhances images by: cropping, background removal, color enhancement, and optimization.
"""

from PIL import Image, ImageEnhance, ImageFilter
import os
import sys

def enhance_bracelet_image(input_path, output_path):
    """Enhance a bracelet image for professional product display."""
    try:
        # Open the image
        img = Image.open(input_path)
        
        # Convert to RGB if needed
        if img.mode != 'RGB':
            img = img.convert('RGB')
        
        # Get dimensions
        width, height = img.size
        
        # Auto-crop: Focus on center area (bracelets are usually centered)
        # Crop to remove 20% from edges to focus on bracelet
        crop_margin = 0.15
        left = int(width * crop_margin)
        top = int(height * crop_margin)
        right = int(width * (1 - crop_margin))
        bottom = int(height * (1 - crop_margin))
        img = img.crop((left, top, right, bottom))
        
        # Enhance contrast and saturation for vibrant colors
        enhancer = ImageEnhance.Contrast(img)
        img = enhancer.enhance(1.2)  # Increase contrast by 20%
        
        enhancer = ImageEnhance.Color(img)
        img = enhancer.enhance(1.15)  # Increase saturation by 15%
        
        enhancer = ImageEnhance.Sharpness(img)
        img = enhancer.enhance(1.1)  # Slight sharpening
        
        # Apply subtle unsharp mask for clarity
        img = img.filter(ImageFilter.UnsharpMask(radius=1, percent=150, threshold=3))
        
        # Resize to optimal web size (max 1200px width, maintain aspect ratio)
        max_width = 1200
        if img.width > max_width:
            ratio = max_width / img.width
            new_height = int(img.height * ratio)
            img = img.resize((max_width, new_height), Image.Resampling.LANCZOS)
        
        # Save optimized image
        img.save(output_path, 'JPEG', quality=85, optimize=True)
        print(f"✓ Enhanced: {os.path.basename(output_path)}")
        return True
        
    except Exception as e:
        print(f"✗ Error processing {input_path}: {str(e)}")
        return False

def create_clean_background_image(input_path, output_path, bg_color=(255, 255, 255, 0)):
    """Create image with clean white/transparent background."""
    try:
        img = Image.open(input_path)
        
        # Convert to RGBA for transparency
        if img.mode != 'RGBA':
            img = img.convert('RGBA')
        
        # Simple background removal: replace dark/black pixels with transparent
        # This is a basic approach - for production, use more advanced tools
        data = img.getdata()
        new_data = []
        
        for item in data:
            # If pixel is very dark (likely background), make it transparent/white
            r, g, b, a = item
            brightness = (r + g + b) / 3
            
            # Threshold for background detection
            if brightness < 50:  # Very dark = background
                new_data.append((255, 255, 255, 0))  # Transparent
            elif brightness < 100:  # Dark = shadow/background
                new_data.append((250, 250, 250, 255))  # Light gray
            else:
                new_data.append(item)  # Keep original
        
        img.putdata(new_data)
        
        # Create new image with white background
        bg = Image.new('RGB', img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[3])  # Use alpha channel as mask
        
        # Apply same enhancements
        enhancer = ImageEnhance.Contrast(bg)
        bg = enhancer.enhance(1.2)
        
        enhancer = ImageEnhance.Color(bg)
        bg = enhancer.enhance(1.15)
        
        # Resize
        max_width = 1200
        if bg.width > max_width:
            ratio = max_width / bg.width
            new_height = int(bg.height * ratio)
            bg = bg.resize((max_width, new_height), Image.Resampling.LANCZOS)
        
        bg.save(output_path, 'JPEG', quality=90, optimize=True)
        print(f"✓ Created clean background: {os.path.basename(output_path)}")
        return True
        
    except Exception as e:
        print(f"✗ Error creating clean background for {input_path}: {str(e)}")
        return False

def main():
    """Process all bracelet images."""
    script_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.dirname(script_dir)
    images_dir = os.path.join(project_root, 'public', 'images')
    
    if not os.path.exists(images_dir):
        print(f"Error: Images directory not found: {images_dir}")
        sys.exit(1)
    
    # Process each image
    image_files = [
        'lucky-bracelet.jpg',
        'money-magic.jpg',
        'evil-eye.jpg',
        'butterfly-dreams.jpg',
        'peach-paradise.jpg',
        'joey-bracelet.jpg'
    ]
    
    print("🎨 Enhancing bracelet images for professional display...\n")
    
    for filename in image_files:
        input_path = os.path.join(images_dir, filename)
        
        if not os.path.exists(input_path):
            print(f"⚠ Skipping {filename} (not found)")
            continue
        
        # Create backup
        backup_path = input_path.replace('.jpg', '_original.jpg')
        if not os.path.exists(backup_path):
            Image.open(input_path).save(backup_path)
        
        # Enhance the image
        enhance_bracelet_image(input_path, input_path)
    
    print("\n✅ Image enhancement complete!")
    print(f"📁 Enhanced images saved to: {images_dir}")
    print("💡 Original images backed up with '_original' suffix")

if __name__ == '__main__':
    main()

