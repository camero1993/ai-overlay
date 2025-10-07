class ErrorHandler {
  static handleError(error, context = 'Unknown') {
    console.error(`[${context}] Error:`, error);
    
    // In production, you might want to log to a file or service
    if (process.env.NODE_ENV === 'production') {
      // Log to file or external service
    }
  }

  static handleUncaughtException(error) {
    console.error('Uncaught Exception:', error);
    process.exit(1);
  }

  static handleUnhandledRejection(reason, promise) {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  }
}

// Set up global error handlers
process.on('uncaughtException', ErrorHandler.handleUncaughtException);
process.on('unhandledRejection', ErrorHandler.handleUnhandledRejection);

module.exports = ErrorHandler;
