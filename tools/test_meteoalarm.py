import requests, pathlib

headers = {"User-Agent": "MET-weather-app/1.0 (shahjay00785@gmail.com)"}
url = "https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-belgium"

r = requests.get(url, headers=headers, timeout=15)
r.raise_for_status()

out = pathlib.Path(".tmp/meteoalarm_sample.xml")
out.write_text(r.text, encoding="utf-8")
print(f"OK — saved to {out}")
print(f"Status: {r.status_code}, size: {len(r.text)} chars")
# Quick peek at entry count
entry_count = r.text.count("<entry>")
print(f"Entries (warnings) in feed: {entry_count}")
