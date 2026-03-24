const map = L.map("map", {
    center: [20, 0],
    zoom: 3,
    minZoom: 2,
    maxZoom: 18,
    zoomControl: true,
    worldCopyJump: true,
});

// Light, professional tile layer (CartoDB Positron)
L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> ' +
        '&copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: "abcd",
    maxZoom: 20,
}).addTo(map);

// Scale bar
L.control.scale({ imperial: false, position: "bottomleft" }).addTo(map);

// Reset view button
document.getElementById("reset-view").addEventListener("click", function () {
    map.flyTo([20, 0], 3, { duration: 1.2 });
});
