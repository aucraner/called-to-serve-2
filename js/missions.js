// Load missions from JSON
let allMissions = [];

async function loadMissions() {

const response = await fetch("data/missions.json");
const data = await response.json();

allMissions = data.missions;

displayMissions(allMissions);

}

// Display missions
function displayMissions(missions) {

const container = document.getElementById("missionContainer");

container.innerHTML = "";

missions.forEach(mission => {

const card = document.createElement("div");
card.classList.add("mission-card");

card.innerHTML = `
<h3>${mission.name}</h3>

<p><strong>Country:</strong> ${mission.country}</p>
<p><strong>Language:</strong> ${mission.language}</p>
<p><strong>Climate:</strong> ${mission.climate}</p>

<a class="mission-btn" href="mission.html?name=${encodeURIComponent(mission.name)}">
View Mission
</a>
`;

container.appendChild(card);

});

}

// Search function
function searchMissions() {

const searchValue = document.getElementById("missionSearch").value.toLowerCase();

const filtered = allMissions.filter(mission =>
mission.name.toLowerCase().includes(searchValue)
);

displayMissions(filtered);

}

// Climate filter
function filterClimate() {

const selectedClimate = document.getElementById("climateFilter").value;

if (selectedClimate === "all") {

displayMissions(allMissions);
return;

}

const filtered = allMissions.filter(mission =>
mission.climate.toLowerCase().includes(selectedClimate.toLowerCase())
);

displayMissions(filtered);

}

// Load missions when page opens
loadMissions();