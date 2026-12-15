import {
  Sun,
  CloudSun,
  CloudFog,
  CloudRain,
  Snowflake,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  Cloud,
} from 'lucide-react';
import { getWeatherInfo } from '../../utils/weatherHelpers';

const ICON_MAP = {
  Sun,
  CloudSun,
  CloudFog,
  CloudRain,
  Snowflake,
  CloudDrizzle,
  CloudSnow,
  CloudLightning,
  Cloud,
};

export default function WeatherIcon({ code, className = 'w-6 h-6' }) {
  const { iconName, color, label } = getWeatherInfo(code);
  const IconComponent = ICON_MAP[iconName] || Cloud;

  return <IconComponent className={`${className} ${color}`} aria-label={label} />;
}