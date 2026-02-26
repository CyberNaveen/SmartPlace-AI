// Icon utility to handle responsive icons

// Menu icons by size
export const menuIcons = {
  38: require('../assets/icons/menu/menu-38.png'),
  50: require('../assets/icons/menu/menu-50.png'),
  50_2: require('../assets/icons/menu/menu-50-2.png'),
  50_3: require('../assets/icons/menu/menu-50-3.png'),
  75: require('../assets/icons/menu/menu-75.png'),
  100: require('../assets/icons/menu/menu-100.png'),
  100_2: require('../assets/icons/menu/menu-100-2.png'),
  100_3: require('../assets/icons/menu/menu-100-3.png'),
  100_4: require('../assets/icons/menu/menu-100-4.png'),
  150: require('../assets/icons/menu/menu-150.png'),
  150_2: require('../assets/icons/menu/menu-150-2.png'),
  200: require('../assets/icons/menu/menu-200.png'),
  500: require('../assets/icons/menu/menu-500.png'),
};

// Cancel icons by size
export const cancelIcons = {
  38: require('../assets/icons/cancel/cancel-38.png'),
  50: require('../assets/icons/cancel/cancel-50.png'),
  50_2: require('../assets/icons/cancel/cancel-50-2.png'),
  50_3: require('../assets/icons/cancel/cancel-50-3.png'),
  75: require('../assets/icons/cancel/cancel-75.png'),
  100: require('../assets/icons/cancel/cancel-100.png'),
  100_2: require('../assets/icons/cancel/cancel-100-2.png'),
  100_3: require('../assets/icons/cancel/cancel-100-3.png'),
  100_4: require('../assets/icons/cancel/cancel-100-4.png'),
  150: require('../assets/icons/cancel/cancel-150.png'),
  150_2: require('../assets/icons/cancel/cancel-150-2.png'),
  200: require('../assets/icons/cancel/cancel-200.png'),
  500: require('../assets/icons/cancel/cancel-500.png'),
};

// Helper function to get appropriate icon based on screen size
export const getResponsiveIcon = (iconSet, baseSize = 38) => {
  // You can implement logic to choose icon based on screen width
  const screenWidth = window.innerWidth;
  
  if (screenWidth <= 480) return iconSet[38] || iconSet[baseSize];
  if (screenWidth <= 768) return iconSet[50] || iconSet[75] || iconSet[baseSize];
  if (screenWidth <= 1024) return iconSet[75] || iconSet[100] || iconSet[baseSize];
  if (screenWidth <= 1440) return iconSet[100] || iconSet[150] || iconSet[baseSize];
  return iconSet[150] || iconSet[200] || iconSet[500] || iconSet[baseSize];
};