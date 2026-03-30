async function loadMissionMap(){

const map = L.map('missionMap').setView([39.5, -98.35], 4);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '&copy; OpenStreetMap'
}).addTo(map);

const response = await fetch("data/missions.json");
const data = await response.json();

data.missions.forEach(mission => {

// simple approximate coordinates
const coordinates = getMissionCoordinates(mission.name);

if(!coordinates) return;

const marker = L.marker(coordinates).addTo(map);

marker.bindPopup(`
<strong>${mission.name}</strong><br>
${mission.climate}<br><br>
<a href="mission.html?name=${encodeURIComponent(mission.name)}">
View Mission
</a>
`);

});

}

function getMissionCoordinates(name){

const coords = {

"Texas Dallas North Mission":[32.7767,-96.7970],
"Florida Orlando Mission":[28.5383,-81.3792],
"California San Diego Mission":[32.7157,-117.1611],
"Washington Seattle Mission":[47.6062,-122.3321],
"New York New York Mission":[40.7128,-74.0060],
"Nevada Las Vegas Mission":[36.1699,-115.1398],
"Colorado Denver North Mission":[39.7392,-104.9903],
"Arizona Phoenix East Mission":[33.4484,-112.0740],
"Oregon Portland Mission":[45.5152,-122.6784],
"Minnesota Minneapolis Mission":[44.9778,-93.2650]

};

return coords[name];

}

loadMissionMap();