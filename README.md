AMD-WebApp Offline Helper
This package helps you create an offline copy of the AMD WebApp with 20 retina images from Wikimedia Commons.

How to use:
1. Unzip the package and open index.html to try the gallery (it will load images from Wikimedia if online).
2. To download the 20 images locally for offline use, run the provided script (Linux/macOS):
   cd AMD-WebApp_OfflineHelper
   chmod +x download_images.sh
   ./download_images.sh
   This will populate assets/images/retina/ with 20 images.
3. Re-open index.html — the gallery will use local images if present.

Notes:
- The download script uses curl or wget; make sure one is installed.
- All images are from Wikimedia Commons. The script downloads the files under their original filenames.
- If you prefer, you can manually download specific images and place them in assets/images/retina/.
