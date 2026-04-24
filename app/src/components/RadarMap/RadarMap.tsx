import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { fetchRadarManifest } from '../../api/rainViewer'
import type { RadarFrame, RainViewerResponse } from '../../types/weather'

// Fix Leaflet default marker icons broken by Vite's asset hashing
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow })

const BRUSSELS: L.LatLngExpression = [50.85, 4.35]
const TILE_SIZE = 512
const COLOR_SCHEME = 2 // RainViewer colour scheme

function buildTileUrl(manifest: RainViewerResponse, frame: RadarFrame) {
  return `${manifest.host}${frame.path}/${TILE_SIZE}/{z}/{x}/{y}/${COLOR_SCHEME}/1_1.png`
}

function formatFrameTime(unixSec: number): string {
  return new Date(unixSec * 1000).toLocaleTimeString('en-BE', { hour: '2-digit', minute: '2-digit' })
}

export function RadarMap() {
  const mapRef = useRef<L.Map | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const radarLayerRef = useRef<L.TileLayer | null>(null)

  const [manifest, setManifest] = useState<RainViewerResponse | null>(null)
  const [frames, setFrames] = useState<RadarFrame[]>([])
  const [frameIndex, setFrameIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  // Init Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center: BRUSSELS,
      zoom: 7,
      zoomControl: true,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    mapRef.current = map
    return () => { map.remove(); mapRef.current = null }
  }, [])

  // Fetch RainViewer manifest
  useEffect(() => {
    fetchRadarManifest()
      .then((m) => {
        setManifest(m)
        const past = m.radar.past
        setFrames(past)
        setFrameIndex(past.length - 1) // start at latest frame
      })
      .catch(() => setError(true))
  }, [])

  // Swap radar tile layer when frame changes
  useEffect(() => {
    if (!mapRef.current || !manifest || frames.length === 0) return

    const frame = frames[frameIndex]
    const url = buildTileUrl(manifest, frame)

    if (radarLayerRef.current) {
      mapRef.current.removeLayer(radarLayerRef.current)
    }

    const layer = L.tileLayer(url, {
      opacity: 0.6,
      tileSize: TILE_SIZE,
      zoomOffset: -1,
      attribution: 'RainViewer',
    }).addTo(mapRef.current)

    radarLayerRef.current = layer
  }, [frameIndex, manifest, frames])

  // Play/pause animation
  useEffect(() => {
    if (!playing || frames.length === 0) return
    const id = setInterval(() => {
      setFrameIndex((i) => (i + 1) % frames.length)
    }, 600)
    return () => clearInterval(id)
  }, [playing, frames])

  const currentFrame = frames[frameIndex]

  return (
    <div className="flex flex-col gap-3">
      {/* Map container */}
      <div
        ref={containerRef}
        className="h-[480px] w-full rounded-2xl overflow-hidden shadow-md"
        aria-label="Radar map"
      />

      {/* Controls */}
      {error ? (
        <p className="text-sm text-red-500">Could not load radar data.</p>
      ) : frames.length === 0 ? (
        <p className="text-sm text-slate-400">Loading radar frames…</p>
      ) : (
        <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-800 flex flex-col gap-3">
          {/* Timeline scrubber */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause' : 'Play'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white shadow hover:bg-blue-700 transition-colors"
            >
              {playing ? '⏸' : '▶'}
            </button>

            <input
              type="range"
              min={0}
              max={frames.length - 1}
              value={frameIndex}
              onChange={(e) => { setPlaying(false); setFrameIndex(Number(e.target.value)) }}
              className="flex-1 accent-blue-600"
              aria-label="Radar frame"
            />

            <span className="w-12 text-right text-sm font-mono text-slate-600 dark:text-slate-300">
              {currentFrame ? formatFrameTime(currentFrame.time) : '—'}
            </span>
          </div>

          {/* Frame timestamps */}
          <div className="flex justify-between px-1">
            <span className="text-xs text-slate-400">
              {frames[0] ? formatFrameTime(frames[0].time) : ''}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {frames.length} frames · Precipitation radar
            </span>
            <span className="text-xs text-slate-400">
              {frames[frames.length - 1] ? formatFrameTime(frames[frames.length - 1].time) : ''}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
