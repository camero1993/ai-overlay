const { desktopCapturer } = require('electron');
const sharp = require('sharp');

async function captureScreenshot() {
  try {
    const sources = await desktopCapturer.getSources({
      types: ['screen'],
      thumbnailSize: { width: 1920, height: 1080 }
    });

    if (sources.length === 0) {
      throw new Error('No screen sources available. Please grant screen recording permissions to Digital Mind Extension in System Preferences > Security & Privacy > Privacy > Screen Recording');
    }

    const source = sources[0];
    const image = source.thumbnail;
    
    // Debug logging
    console.log('Source object:', {
      id: source.id,
      name: source.name,
      thumbnailType: typeof source.thumbnail,
      thumbnailIsBuffer: Buffer.isBuffer(source.thumbnail),
      thumbnailLength: source.thumbnail ? source.thumbnail.length : 'N/A'
    });
    
    // Validate thumbnail data
    if (!image) {
      throw new Error('No thumbnail data available. Please grant screen recording permissions to Digital Mind Extension in System Preferences > Security & Privacy > Privacy > Screen Recording');
    }
    
    // Convert NativeImage to Buffer if needed
    let imageBuffer;
    if (Buffer.isBuffer(image)) {
      imageBuffer = image;
    } else if (image && typeof image.toPNG === 'function') {
      // It's a NativeImage object, convert to PNG buffer
      imageBuffer = image.toPNG();
    } else {
      console.error('Thumbnail is not a Buffer or NativeImage:', typeof image, image);
      throw new Error('Invalid thumbnail data format - expected Buffer or NativeImage but got ' + typeof image);
    }
    
    // Process image with Sharp
    const processedImage = await sharp(imageBuffer)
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
