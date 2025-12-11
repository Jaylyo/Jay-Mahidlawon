import { WeatherForecast } from '../types';

// Helper to get formatted date
const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

// Helper to get day name
const getDayName = (date: Date): string => {
  return date.toLocaleDateString('en-US', { weekday: 'long' });
};

// Simulate realistic weather changes based on date
export const getWeatherForecast = (): WeatherForecast[] => {
  const forecasts: WeatherForecast[] = [];
  const today = new Date();

  // Conditions pool
  const conditions: WeatherForecast['condition'][] = ['Sunny', 'Cloudy', 'Rainy', 'Cloudy', 'Sunny'];
  
  for (let i = 0; i < 4; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);

    // Simple pseudo-random logic based on date to keep it consistent for the specific day
    // but changing across days.
    const dateNum = nextDate.getDate();
    const conditionIndex = (dateNum + i) % conditions.length;
    
    // Base temp for Cebu (26-32 range)
    const baseTemp = 28;
    const tempVariation = (dateNum % 5) - 2; // -2 to +2

    forecasts.push({
      date: formatDate(nextDate),
      dayName: i === 0 ? 'Today' : getDayName(nextDate),
      temp: baseTemp + tempVariation,
      condition: conditions[conditionIndex],
      windSpeed: 10 + (dateNum % 15),
      humidity: 75 + (dateNum % 20)
    });
  }

  return forecasts;
};
