import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Guideline sizes based on a standard device (e.g., iPhone 8 - 375x667)
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 667;

const dynamicSize = (size) => {
  const scaleFactor = Math.min(width / guidelineBaseWidth, height / guidelineBaseHeight);
  return size * scaleFactor;
};

export default dynamicSize;