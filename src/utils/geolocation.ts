/**
 * Get user's current location with proper error handling
 */
export interface GeolocationOptions {
  timeout?: number;
  enableHighAccuracy?: boolean;
  maximumAge?: number;
}

export interface GeolocationResult {
  success: boolean;
  latitude?: number;
  longitude?: number;
  error?: string;
  errorCode?: number;
}

const DEFAULT_OPTIONS: GeolocationOptions = {
  timeout: 10000, // 10 seconds
  enableHighAccuracy: false,
  maximumAge: 300000, // 5 minutes
};

/**
 * Get current position with improved error handling
 */
export const getCurrentPosition = (
  options: GeolocationOptions = {}
): Promise<GeolocationResult> => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({
        success: false,
        error: "Geolocation is not supported by your browser. Please use a modern browser or search for a city manually.",
        errorCode: 0,
      });
      return;
    }

    const opts = { ...DEFAULT_OPTIONS, ...options };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          success: true,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        let errorMessage = "Unable to get your location.";
        let errorCode = error.code;

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage =
              "Location access denied. Please enable location permissions in your browser settings and try again.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage =
              "Location information is unavailable. Please check your device's location settings.";
            break;
          case error.TIMEOUT:
            errorMessage =
              "Location request timed out. Please check your connection and try again.";
            break;
          default:
            errorMessage = "An unknown error occurred while getting your location.";
            break;
        }

        resolve({
          success: false,
          error: errorMessage,
          errorCode,
        });
      },
      opts
    );
  });
};

/**
 * Check if geolocation is available
 */
export const isGeolocationAvailable = (): boolean => {
  return "geolocation" in navigator;
};

