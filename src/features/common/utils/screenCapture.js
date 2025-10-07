const { desktopCapturer } = require('electron');
const sharp = require('sharp');

async function captureScreenshot() {
  try {
    const sources = await desktopCapturer.getSources({
      types: ['screen'],
      thumbnailSize: { width: 1920, height: 1080 }
    });

    if (sources.length === 0) {
      throw new Error('No screen sources available - check screen recording permissions');
    }

    const source = sources[0];
    const image = source.thumbnail;
    
    // Process image with Sharp
    const processedImage = await sharp(image)
      .resize({ height: 800 })
      .jpeg({ quality: 80 })
      .toBuffer();

    return processedImage.toString('base64');
  } catch (error) {
    console.error('Screen capture error:', error);
    throw error;
  }
}

module.exports = { captureScreenshot };
