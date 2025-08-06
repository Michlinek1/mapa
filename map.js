function przystankiMarkery(map, centerCoords) {
  const overpassUrl = `https://overpass-api.de/api/interpreter?data=[out:json];node[highway=bus_stop](around:15000,${centerCoords[0]},${centerCoords[1]});out;`;

  fetch(overpassUrl)
    .then(response => response.json())
    .then(data => {
      data.elements.forEach(element => {
        if (element.lat && element.lon) {
          const name = element.tags?.name || "Przystanek bez nazwy";
          L.marker([element.lat, element.lon])
            .addTo(map)
            .bindPopup(name);
        }
      });
    })
    .catch(error => {
      console.error("Błąd pobierania przystanków z Overpass API:", error);
    });
}
document.addEventListener("DOMContentLoaded", function () {
  const centerCoords = [51.98094126490838, 23.376371468642105];
  const map = L.map("map").setView(centerCoords, 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

L.circle([51.98094126490838, 23.376371468642105], {
    radius: 5000,
    color: "Red",
    fillOpacity: 0.3
}).addTo(map)


L.circle([51.98094126490838, 23.376371468642105], {
    radius: 10000,
    fillOpacity: 0.2
}).addTo(map)

L.circle([51.98094126490838, 23.376371468642105], {
    radius: 15000,
    color: "Green",
    fillOpacity: 0.1
}).addTo(map)
  przystankiMarkery(map, centerCoords);
});