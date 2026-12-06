const fs = require('node:fs');
const path = require('node:path');

const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=-6.9667&longitude=110.4167&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=Asia%2FJakarta&forecast_days=1';

const WMO_DESCRIPTIONS = {
  0: 'clear sky',
  1: 'mainly clear',
  2: 'partly cloudy',
  3: 'overcast',
  45: 'fog',
  48: 'depositing rime fog',
  51: 'light drizzle',
  53: 'moderate drizzle',
  55: 'dense drizzle',
  56: 'light freezing drizzle',
  57: 'dense freezing drizzle',
  61: 'light rain',
  63: 'moderate rain',
  65: 'heavy rain',
  66: 'light freezing rain',
  67: 'heavy freezing rain',
  71: 'slight snow',
  73: 'moderate snow',
  75: 'heavy snow',
  77: 'snow grains',
  80: 'slight rain showers',
  81: 'moderate rain showers',
  82: 'violent rain showers',
  85: 'slight snow showers',
  86: 'heavy snow showers',
  95: 'thunderstorm',
  96: 'thunderstorm with slight hail',
  99: 'thunderstorm with heavy hail',
};

function extractTime(isoTimestamp) {
  if (typeof isoTimestamp !== 'string' || !isoTimestamp.includes('T')) {
    throw new Error(`Unexpected sunrise/sunset format: ${isoTimestamp}`);
  }
  return isoTimestamp.split('T')[1].slice(0, 5);
}

function formatRefreshDate(date) {
  const formatted = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta',
  }).format(date);
  return `${formatted} WIB`;
}

async function main() {
  const response = await fetch(WEATHER_URL);
  if (!response.ok) {
    throw new Error(`Open-Meteo HTTP ${response.status}`);
  }
  const data = await response.json();

  if (
    !data.current ||
    typeof data.current.temperature_2m !== 'number' ||
    typeof data.current.weather_code !== 'number' ||
    !data.daily ||
    !Array.isArray(data.daily.sunrise) ||
    !Array.isArray(data.daily.sunset)
  ) {
    throw new Error('Unexpected Open-Meteo response schema');
  }

  const replacements = {
    '{{WEATHER_TEMP}}': String(Math.round(data.current.temperature_2m)),
    '{{WEATHER_DESC}}': WMO_DESCRIPTIONS[data.current.weather_code] || 'mixed conditions',
    '{{SUN_RISE}}': extractTime(data.daily.sunrise[0]),
    '{{SUN_SET}}': extractTime(data.daily.sunset[0]),
    '{{REFRESH_DATE}}': formatRefreshDate(new Date()),
  };

  const templatePath = path.join(__dirname, 'main.template.md');
  let output = fs.readFileSync(templatePath, 'utf8');

  for (const [token, value] of Object.entries(replacements)) {
    output = output.split(token).join(value);
  }

  const leftover = output.match(/\{\{[A-Z0-9_]+\}\}/g);
  if (leftover) {
    throw new Error(`Unreplaced template tokens: ${leftover.join(', ')}`);
  }

  const outPath = path.join(__dirname, 'README.md');
  fs.writeFileSync(outPath, output, 'utf8');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
