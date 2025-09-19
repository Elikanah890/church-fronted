import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { apiService } from '../services/api';

const VideoFeed: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  const handleImageLoad = () => {
    setIsLoading(false);
    setError(null);
    setRetryCount(0);
  };

  const handleImageError = () => {
    setIsLoading(false);
    setError('Failed to load video feed. Please check if the backend is running.');
    
    // Auto-retry mechanism
    if (retryCount < 3) {
      setTimeout(() => {
        setIsLoading(true);
        setError(null);
        setRetryCount(prev => prev + 1);
      }, 3000);
    }
  };

  const handleRetry = () => {
    setIsLoading(true);
    setError(null);
    setRetryCount(0);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Live Video Feed</h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600 dark:text-gray-400">LIVE</span>
        </div>
      </div>
      
      <div className="relative bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-700">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}
        
        {error ? (
          <div className="aspect-video flex items-center justify-center">
            <div className="text-center">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-2" />
              <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
              <button
                onClick={handleRetry}
                className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                Retry Connection
              </button>
              {retryCount > 0 && (
                <p className="text-xs text-gray-500 mt-2">Retry attempt: {retryCount}/3</p>
              )}
            </div>
          </div>
        ) : (
          <img
            src={`${apiService.getVideoFeedUrl()}?t=${Date.now()}`}
            alt="Live Video Feed"
            className="w-full h-auto max-w-full aspect-video object-cover"
            onLoad={handleImageLoad}
            onError={handleImageError}
            style={{ display: isLoading ? 'none' : 'block' }}
          />
        )}
      </div>
    </div>
  );
};

export default VideoFeed;