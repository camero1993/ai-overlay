/**
 * Unit Tests for ScreenCapture Utility
 * Tests screenshot capture functionality and image processing
 */

// Mock electron desktopCapturer
const mockDesktopCapturer = {
  getSources: jest.fn()
};

jest.mock('electron', () => ({
  desktopCapturer: mockDesktopCapturer
}));

// Mock sharp for image processing
const mockSharp = {
  resize: jest.fn().mockReturnThis(),
  jpeg: jest.fn().mockReturnThis(),
  toBuffer: jest.fn()
};

const mockSharpConstructor = jest.fn(() => mockSharp);

jest.mock('sharp', () => {
  return mockSharpConstructor;
});

const { captureScreenshot } = require('../../../src/features/common/utils/screenCapture');

describe('ScreenCapture Utility Unit Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset sharp mock to default implementation
    mockSharpConstructor.mockImplementation(() => mockSharp);
  });

  describe('Screenshot Capture', () => {
    test('should capture screenshot successfully', async () => {
      // Mock desktop capturer response
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: Buffer.from('mock-image-data')
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);

      // Mock sharp processing
      const processedImage = Buffer.from('processed-image-data');
      mockSharp.toBuffer.mockResolvedValue(processedImage);

      const result = await captureScreenshot();

      expect(mockDesktopCapturer.getSources).toHaveBeenCalledWith({
        types: ['screen'],
        thumbnailSize: { width: 1920, height: 1080 }
      });
      expect(mockSharpConstructor).toHaveBeenCalledWith(mockSources[0].thumbnail);
      expect(mockSharp.resize).toHaveBeenCalledWith({ height: 800 });
      expect(mockSharp.jpeg).toHaveBeenCalledWith({ quality: 80 });
      expect(mockSharp.toBuffer).toHaveBeenCalled();
      expect(result).toBe(processedImage.toString('base64'));
    });

    test('should handle no screen sources available', async () => {
      mockDesktopCapturer.getSources.mockResolvedValue([]);

      await expect(captureScreenshot()).rejects.toThrow('No screen sources available - check screen recording permissions');
    });

    test('should handle desktop capturer errors', async () => {
      mockDesktopCapturer.getSources.mockRejectedValue(new Error('Screen recording permission denied'));

      await expect(captureScreenshot()).rejects.toThrow('Screen recording permission denied');
    });

    test('should handle sharp processing errors', async () => {
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: Buffer.from('mock-image-data')
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      mockSharp.toBuffer.mockRejectedValue(new Error('Image processing failed'));

      await expect(captureScreenshot()).rejects.toThrow('Image processing failed');
    });

    test('should process image with correct parameters', async () => {
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: Buffer.from('mock-image-data')
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      mockSharp.toBuffer.mockResolvedValue(Buffer.from('processed-data'));

      await captureScreenshot();

      // Verify sharp processing chain
      expect(mockSharp.resize).toHaveBeenCalledWith({ height: 800 });
      expect(mockSharp.jpeg).toHaveBeenCalledWith({ quality: 80 });
      expect(mockSharp.toBuffer).toHaveBeenCalled();
    });

    test('should return base64 encoded result', async () => {
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: Buffer.from('mock-image-data')
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      
      const processedBuffer = Buffer.from('test-image-data');
      mockSharp.toBuffer.mockResolvedValue(processedBuffer);

      const result = await captureScreenshot();

      expect(typeof result).toBe('string');
      expect(result).toBe(processedBuffer.toString('base64'));
    });
  });

  describe('Image Processing Configuration', () => {
    test('should use correct thumbnail size', async () => {
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: Buffer.from('mock-image-data')
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      mockSharp.toBuffer.mockResolvedValue(Buffer.from('processed-data'));

      await captureScreenshot();

      expect(mockDesktopCapturer.getSources).toHaveBeenCalledWith({
        types: ['screen'],
        thumbnailSize: { width: 1920, height: 1080 }
      });
    });

    test('should resize image to correct height', async () => {
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: Buffer.from('mock-image-data')
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      mockSharp.toBuffer.mockResolvedValue(Buffer.from('processed-data'));

      await captureScreenshot();

      expect(mockSharp.resize).toHaveBeenCalledWith({ height: 800 });
    });

    test('should use correct JPEG quality', async () => {
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: Buffer.from('mock-image-data')
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      mockSharp.toBuffer.mockResolvedValue(Buffer.from('processed-data'));

      await captureScreenshot();

      expect(mockSharp.jpeg).toHaveBeenCalledWith({ quality: 80 });
    });
  });

  describe('Error Scenarios', () => {
    test('should handle invalid thumbnail data', async () => {
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: null // Invalid thumbnail
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      
      // Mock sharp to throw an error when given null input
      mockSharpConstructor.mockImplementation(() => {
        throw new Error('Invalid input');
      });

      await expect(captureScreenshot()).rejects.toThrow('Invalid input');
    });

    test('should handle empty thumbnail buffer', async () => {
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: Buffer.alloc(0) // Empty buffer
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      mockSharp.toBuffer.mockRejectedValue(new Error('Empty buffer'));

      await expect(captureScreenshot()).rejects.toThrow('Empty buffer');
    });

    test('should handle multiple screen sources', async () => {
      const mockSources = [
        { id: 'screen:0', name: 'Screen 1', thumbnail: Buffer.from('screen1-data') },
        { id: 'screen:1', name: 'Screen 2', thumbnail: Buffer.from('screen2-data') }
      ];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      mockSharp.toBuffer.mockResolvedValue(Buffer.from('processed-data'));

      const result = await captureScreenshot();

      // Should use the first screen source
      expect(mockSharpConstructor).toHaveBeenCalledWith(mockSources[0].thumbnail);
      expect(result).toBeDefined();
    });
  });

  describe('Performance Considerations', () => {
    test('should handle large image processing', async () => {
      const largeImageData = Buffer.alloc(1024 * 1024); // 1MB buffer
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: largeImageData
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      mockSharp.toBuffer.mockResolvedValue(Buffer.from('compressed-data'));

      const result = await captureScreenshot();

      expect(result).toBeDefined();
      expect(mockSharp.resize).toHaveBeenCalledWith({ height: 800 });
    });

    test('should process image efficiently', async () => {
      const mockSources = [{
        id: 'screen:0',
        name: 'Entire Screen',
        thumbnail: Buffer.from('mock-image-data')
      }];
      mockDesktopCapturer.getSources.mockResolvedValue(mockSources);
      mockSharp.toBuffer.mockResolvedValue(Buffer.from('processed-data'));

      const startTime = Date.now();
      await captureScreenshot();
      const endTime = Date.now();

      // Should complete quickly (this is a mock, but tests the flow)
      expect(endTime - startTime).toBeLessThan(1000);
    });
  });
});
