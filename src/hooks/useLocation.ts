import { useCallback, useState } from 'react';
import type { Coordinates } from '../types/weather';

export function useLocation() {
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const getLocation = useCallback(async (): Promise<Coordinates> => {
    setLocationError(null);

    if (!navigator.geolocation) {
      const message = '当前浏览器不支持定位功能。';
      setLocationError(message);
      throw new Error(message);
    }

    setIsLocating(true);

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsLocating(false);
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (error) => {
          const message = error.code === error.PERMISSION_DENIED ? '定位权限被拒绝，可改用城市搜索。' : '定位失败，请稍后重试。';
          setLocationError(message);
          setIsLocating(false);
          reject(new Error(message));
        },
        {
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 300000,
        },
      );
    });
  }, []);

  return {
    getLocation,
    isLocating,
    locationError,
  };
}
