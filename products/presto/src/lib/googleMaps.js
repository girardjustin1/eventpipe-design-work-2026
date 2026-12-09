// Google Maps JS API loader. Injects the script once, on demand, with the
// marker library (for AdvancedMarkerElement / price pills).
//
// The key is read from the build only: VITE_GOOGLE_MAPS_API_KEY
//   - local dev: a gitignored .env file in the repository root
//   - deployed : a GitHub Actions secret of the same name (see .github/workflows/pages.yml)
// A Maps JS key is always visible in the browser, so its protection is on
// Google's side: restrict it to the Maps JavaScript API and to the website
// addresses allowed to use it, and cap its daily quota.
const BUILD_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''

let promise = null

/** True when a build-time Maps key is configured (so the UI can fall back). */
export const hasMapsKey = () => !!BUILD_KEY

/** Load (or reuse) the Google Maps JS API. Resolves with `google.maps`. */
export function loadGoogleMaps () {
  const key = BUILD_KEY
  if (!key) return Promise.reject(new Error('Missing Google Maps API key'))
  if (promise) return promise
  promise = new Promise((resolve, reject) => {
    if (window.google && window.google.maps) { resolve(window.google.maps); return }
    const cb = '__prestoGmapsReady'
    window[cb] = () => resolve(window.google.maps)
    const s = document.createElement('script')
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=marker&loading=async&callback=${cb}`
    s.async = true
    s.onerror = () => { promise = null; reject(new Error('Failed to load Google Maps JS API')) }
    document.head.appendChild(s)
  })
  return promise
}
