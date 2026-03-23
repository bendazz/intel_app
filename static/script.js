// ── Initialize Map ──
const map = L.map('map', {
    center: [20, 0],
    zoom: 3,
    minZoom: 2,
    maxZoom: 18,
    zoomControl: true,
    attributionControl: true
});

// Dark tile layer — CartoDB Dark Matter (no hue-rotate needed)
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
}).addTo(map);

// ── Clock ──
function updateClock() {
    const now = new Date();
    const utc = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    document.getElementById('datetime').textContent = utc;
}
updateClock();
setInterval(updateClock, 1000);

// ── Coordinates & Zoom ──
const coordsEl = document.getElementById('coords');
const zoomEl = document.getElementById('zoom-level');

function updateZoom() {
    zoomEl.textContent = 'ZOOM: ' + map.getZoom();
}
updateZoom();
map.on('zoomend', updateZoom);

map.on('mousemove', function (e) {
    coordsEl.textContent = 'LAT: ' + e.latlng.lat.toFixed(4) + ' | LNG: ' + e.latlng.lng.toFixed(4);
});
