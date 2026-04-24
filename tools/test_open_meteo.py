import requests, json, pathlib

params = {
    "latitude": 50.85,
    "longitude": 4.35,
    "current": ["temperature_2m", "relative_humidity_2m", "wind_speed_10m", "wind_direction_10m", "weather_code", "precipitation"],
    "hourly": ["temperature_2m", "precipitation_probability", "windspeed_10m", "wind_direction_10m", "weather_code"],
    "daily": ["temperature_2m_max", "temperature_2m_min", "precipitation_sum", "sunrise", "sunset", "weather_code"],
    "timezone": "Europe/Brussels",
    "forecast_days": 7,
}

r = requests.get("https://api.open-meteo.com/v1/forecast", params=params)
r.raise_for_status()
data = r.json()

out = pathlib.Path(".tmp/open_meteo_sample.json")
out.write_text(json.dumps(data, indent=2))
print(f"OK — saved to {out}")
print(f"Keys: {list(data.keys())}")
print(f"Current temp: {data['current']['temperature_2m']}°C")
