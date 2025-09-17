@echo off
echo Installing required packages...
pip install -r requirements.txt

echo.
echo Converting PNG files to WebP...
python convert_png_to_webp.py

echo.
echo Conversion complete! Press any key to exit.
pause
