import requests, json, pathlib

r = requests.get("https://api.rainviewer.com/public/weather-maps.json")
r.raise_for_status()
data = r.json()

out = pathlib.Path(".tmp/rainviewer_sample.json")
out.write_text(json.dumps(data, indent=2))
print(f"OK — saved to {out}")
print(f"Host: {data.get('host')}")
radar_frames = data.get("radar", {}).get("past", [])
print(f"Radar frames available: {len(radar_frames)}")
if radar_frames:
    print(f"Latest frame path: {radar_frames[-1]['path']}")
