import { useWindowDimensions } from 'react-native';

export interface ResponsiveMetrics {
  width: number;
  height: number;
  isSmallScreen: boolean;
  isTablet: boolean;
  isLandscape: boolean;
  horizontalPadding: number;
  formMaxWidth: number;
  contentMaxWidth: number;
}

/**
 * Provides reactive viewport breakpoints and spacing tokens across phones, tablets, and web.
 */
export function useResponsive(): ResponsiveMetrics {
  const { width, height } = useWindowDimensions();
  const isSmallScreen = width < 360;
  const isTablet = width >= 768;
  const isLandscape = width > height;

  return {
    width,
    height,
    isSmallScreen,
    isTablet,
    isLandscape,
    horizontalPadding: isSmallScreen ? 16 : isTablet ? 32 : 20,
    formMaxWidth: 480,
    contentMaxWidth: 840,
  };
}
