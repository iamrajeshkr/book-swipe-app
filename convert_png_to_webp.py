#!/usr/bin/env python3
"""
PNG to WebP Converter
Converts PNG images to WebP format while maintaining high quality.

Requirements:
- Pillow (PIL): pip install Pillow

Usage:
python convert_png_to_webp.py
"""

import os
import sys
from pathlib import Path
from PIL import Image
import argparse

def convert_png_to_webp(input_dir, output_dir=None, quality=95, lossless=False, delete_original=False):
    """
    Convert PNG files to WebP format.
    
    Args:
        input_dir (str): Directory containing PNG files
        output_dir (str): Directory to save WebP files (defaults to input_dir)
        quality (int): WebP quality (1-100, ignored if lossless=True)
        lossless (bool): Use lossless compression
        delete_original (bool): Delete original PNG files after conversion
    """
    
    input_path = Path(input_dir)
    if not input_path.exists():
        print(f"Error: Input directory '{input_dir}' does not exist.")
        return False
    
    # Set output directory
    if output_dir:
        output_path = Path(output_dir)
        output_path.mkdir(parents=True, exist_ok=True)
    else:
        output_path = input_path
    
    # Find all PNG files
    png_files = list(input_path.glob("*.png"))
    if not png_files:
        print(f"No PNG files found in '{input_dir}'")
        return False
    
    print(f"Found {len(png_files)} PNG files to convert...")
    print(f"Output directory: {output_path}")
    print(f"Quality: {quality}{' (lossless)' if lossless else ''}")
    print("-" * 50)
    
    converted_count = 0
    total_original_size = 0
    total_converted_size = 0
    
    for png_file in png_files:
        try:
            # Open the PNG image
            with Image.open(png_file) as img:
                # Convert to RGB if necessary (WebP doesn't support transparency in some cases)
                if img.mode in ('RGBA', 'LA', 'P'):
                    # Keep transparency if present
                    if img.mode == 'P':
                        img = img.convert('RGBA')
                elif img.mode != 'RGB':
                    img = img.convert('RGB')
                
                # Create output filename
                webp_file = output_path / f"{png_file.stem}.webp"
                
                # Save as WebP
                save_kwargs = {
                    'format': 'WebP',
                    'optimize': True,
                }
                
                if lossless:
                    save_kwargs['lossless'] = True
                else:
                    save_kwargs['quality'] = quality
                
                img.save(webp_file, **save_kwargs)
                
                # Calculate file sizes
                original_size = png_file.stat().st_size
                converted_size = webp_file.stat().st_size
                
                total_original_size += original_size
                total_converted_size += converted_size
                
                # Calculate compression ratio
                compression_ratio = (1 - converted_size / original_size) * 100
                
                print(f"✓ {png_file.name} → {webp_file.name}")
                print(f"  Size: {format_size(original_size)} → {format_size(converted_size)} "
                      f"({compression_ratio:+.1f}%)")
                
                converted_count += 1
                
                # Delete original if requested
                if delete_original:
                    png_file.unlink()
                    print(f"  🗑️  Deleted original: {png_file.name}")
                
        except Exception as e:
            print(f"✗ Error converting {png_file.name}: {str(e)}")
    
    print("-" * 50)
    print(f"Conversion complete!")
    print(f"Converted: {converted_count}/{len(png_files)} files")
    
    if converted_count > 0:
        total_compression = (1 - total_converted_size / total_original_size) * 100
        print(f"Total size: {format_size(total_original_size)} → {format_size(total_converted_size)}")
        print(f"Total compression: {total_compression:+.1f}%")
        print(f"Space saved: {format_size(total_original_size - total_converted_size)}")
    
    return converted_count > 0

def format_size(size_bytes):
    """Format file size in human readable format."""
    if size_bytes == 0:
        return "0 B"
    
    size_names = ["B", "KB", "MB", "GB"]
    i = 0
    while size_bytes >= 1024 and i < len(size_names) - 1:
        size_bytes /= 1024.0
        i += 1
    
    return f"{size_bytes:.1f} {size_names[i]}"

def main():
    parser = argparse.ArgumentParser(description="Convert PNG files to WebP format")
    parser.add_argument("--input", "-i", default="wisdom_byte_covers", 
                       help="Input directory containing PNG files (default: wisdom_byte_covers)")
    parser.add_argument("--output", "-o", default=None,
                       help="Output directory for WebP files (default: same as input)")
    parser.add_argument("--quality", "-q", type=int, default=95, choices=range(1, 101),
                       help="WebP quality 1-100 (default: 95)")
    parser.add_argument("--lossless", "-l", action="store_true",
                       help="Use lossless compression (ignores quality setting)")
    parser.add_argument("--delete", "-d", action="store_true",
                       help="Delete original PNG files after conversion")
    
    args = parser.parse_args()
    
    print("PNG to WebP Converter")
    print("=" * 50)
    
    # Check if Pillow is available
    try:
        from PIL import Image
        print(f"PIL version: {Image.__version__}")
    except ImportError:
        print("Error: Pillow (PIL) is not installed.")
        print("Please install it with: pip install Pillow")
        return 1
    
    # Convert files
    success = convert_png_to_webp(
        input_dir=args.input,
        output_dir=args.output,
        quality=args.quality,
        lossless=args.lossless,
        delete_original=args.delete
    )
    
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())
