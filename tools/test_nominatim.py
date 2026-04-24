import requests, json, pathlib

headers = {"User-Agent": "MET-weather-app/1.0 (shahjay00785@gmail.com)"}
params = {"q": "Brussels, Belgium", "format": "json", "limit": 5, "countrycodes": "be"}

r = requests.get("https://nominatim.openstreetmap.org/search", params=params, headers=headers)
r.raise_for_status()
data = r.json()

out = pathlib.Path(".tmp/nominatim_sample.json")
out.write_text(json.dumps(data, indent=2))
print(f"OK — saved to {out}")
print(f"Results: {len(data)}")
for item in data[:3]:
    print(f"  {item['display_name'][:60]}  lat={item['lat']} lon={item['lon']}")
