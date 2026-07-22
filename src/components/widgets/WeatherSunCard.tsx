import { useEffect, useMemo, useState } from 'react'
import { Card } from '../Card'

const FALLBACK = { lat: -5.1477, lon: 119.4327, label: 'Makassar fallback' }
const TZ = Intl.DateTimeFormat().resolvedOptions().timeZone

type WeatherState = {
  temp: number
  feels: number
  humidity: number
  wind: number
  code: number
  sunrise: string
  sunset: string
  source: 'geo' | 'fallback'
  label: string
}

const weatherText = (code: number) => {
  if (code === 0) return 'Clear'
  if ([1, 2, 3].includes(code)) return 'Clouds'
  if ([45, 48].includes(code)) return 'Fog'
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'Rain'
  if ([95, 96, 99].includes(code)) return 'Storm'
  return 'Mixed'
}

const clock = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: TZ,
  }).format(new Date(iso))

function sunProgress(now: number, sunrise: string, sunset: string) {
  const start = new Date(sunrise).getTime()
  const end = new Date(sunset).getTime()
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 0
  return Math.max(0, Math.min(1, (now - start) / (end - start)))
}

function getPosition() {
  return new Promise<{ lat: number; lon: number; label: string; source: 'geo' | 'fallback' }>(resolve => {
    if (!navigator.geolocation) {
      resolve({ ...FALLBACK, source: 'fallback' })
      return
    }

    navigator.geolocation.getCurrentPosition(
      pos => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude, label: 'Device location', source: 'geo' }),
      () => resolve({ ...FALLBACK, source: 'fallback' }),
      { enableHighAccuracy: false, timeout: 5000, maximumAge: 30 * 60 * 1000 },
    )
  })
}

export function WeatherSunCard({ index }: { index: number }) {
  const [data, setData] = useState<WeatherState | null>(null)
  const [err, setErr] = useState(false)
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    let alive = true

    async function load() {
      try {
        const pos = await getPosition()
        const url = new URL('https://api.open-meteo.com/v1/forecast')
        url.search = new URLSearchParams({
          latitude: String(pos.lat),
          longitude: String(pos.lon),
          current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
          daily: 'sunrise,sunset',
          timezone: TZ,
          forecast_days: '1',
        }).toString()

        const res = await fetch(url)
        if (!res.ok) throw new Error('weather')
        const json = await res.json()
        if (!alive) return

        setData({
          temp: Math.round(json.current.temperature_2m),
          feels: Math.round(json.current.apparent_temperature),
          humidity: Math.round(json.current.relative_humidity_2m),
          wind: Math.round(json.current.wind_speed_10m),
          code: Number(json.current.weather_code),
          sunrise: json.daily.sunrise[0],
          sunset: json.daily.sunset[0],
          source: pos.source,
          label: pos.label,
        })
        setErr(false)
      } catch {
        if (alive) setErr(true)
      }
    }

    load()
    const refresh = window.setInterval(load, 15 * 60 * 1000)
    return () => {
      alive = false
      clearInterval(refresh)
    }
  }, [])

  useEffect(() => {
    const tick = window.setInterval(() => setNow(Date.now()), 60 * 1000)
    return () => clearInterval(tick)
  }, [])

  const sunPct = useMemo(() => (data ? sunProgress(now, data.sunrise, data.sunset) : 0), [data, now])
  const status = data ? weatherText(data.code) : err ? 'Offline' : 'Loading'

  const rise = data ? clock(data.sunrise) : '--:--'
  const set = data ? clock(data.sunset) : '--:--'

  return (
    <Card index={index} label="Weather & sun" right={data?.source === 'geo' ? 'LIVE' : 'SIM'} className="notes-card weather-card">
      <div className="weather-full">
        <div className="weather-main">
          <div>
            <div className="weather-temp">{data ? data.temp : '--'}<small>°C</small></div>
            <div className="mono-sub">{status} · {data?.label ?? 'Locating'}</div>
          </div>
          <div className="sun-dial" style={{ ['--sun' as string]: `${sunPct * 100}%` }}>
            <span />
          </div>
        </div>
        <div className="weather-stats mono-sub">
          <span>Feels {data ? data.feels : '--'}°</span>
          <span>Humidity {data ? data.humidity : '--'}%</span>
          <span>Wind {data ? data.wind : '--'} km/h</span>
          <span>Sunset {set}</span>
        </div>
        <div className="sun-times">
          <span>Rise {rise}</span>
          <span>Set {set}</span>
        </div>
      </div>

      <div className="weather-compact">
        <div className="weather-compact-top">
          <div className="weather-temp">{data ? data.temp : '--'}<small>°</small></div>
          <div className="sun-dial" style={{ ['--sun' as string]: `${sunPct * 100}%` }}>
            <span />
          </div>
        </div>
        <div className="mono-sub weather-compact-status">{status}</div>
        <div className="weather-compact-stats mono-sub">
          <span>{data ? data.feels : '--'}° feel</span>
          <span>{data ? data.humidity : '--'}%</span>
          <span>{data ? data.wind : '--'}k</span>
          <span>↓{set}</span>
        </div>
      </div>
    </Card>
  )
}
