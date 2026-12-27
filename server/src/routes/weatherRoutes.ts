import { Router } from 'express';

export const weatherRouter = Router();

const WMO_CODES: Record<number, string> = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Hazy fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Heavy drizzle',
  61: 'Light rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Light snow',
  80: 'Rain showers',
  95: 'Thunderstorm',
};

weatherRouter.get('/current', async (req, res) => {
  const lat = Number(req.query.lat);
  const lon = Number(req.query.lon);

  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    res.status(400).json({ error: 'Valid lat and lon query parameters are required.' });
    return;
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
      lat.toFixed(4),
    )}&longitude=${encodeURIComponent(
      lon.toFixed(4),
    )}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);

    if (!response.ok) {
      res.status(502).json({ error: 'Weather provider unavailable.' });
      return;
    }

    const payload = (await response.json()) as {
      current?: {
        temperature_2m?: number;
        relative_humidity_2m?: number;
        wind_speed_10m?: number;
        weather_code?: number;
      };
    };

    const current = payload.current;
    if (!current || typeof current.temperature_2m !== 'number') {
      res.status(502).json({ error: 'Unexpected weather response.' });
      return;
    }

    res.json({
      temperature: Math.round(current.temperature_2m),
      humidity: typeof current.relative_humidity_2m === 'number' ? Math.round(current.relative_humidity_2m) : null,
      windSpeedKmh: typeof current.wind_speed_10m === 'number' ? Math.round(current.wind_speed_10m) : null,
      condition: WMO_CODES[current.weather_code ?? -1] ?? 'Ambient outdoor reading',
      location: 'Local area',
    });
  } catch {
    res.status(502).json({ error: 'Unable to reach weather service.' });
  }
});
