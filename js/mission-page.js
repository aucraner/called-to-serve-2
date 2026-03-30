async function loadMission() {

const params = new URLSearchParams(window.location.search);
const missionName = params.get("name");

if (!missionName) return;

const response = await fetch("data/missions.json");
const data = await response.json();

const mission = data.missions.find(m => m.name === missionName);

if (!mission) return;

document.getElementById("missionName").textContent = mission.name;
document.getElementById("missionLocation").textContent = mission.country;

document.getElementById("missionCountry").textContent = mission.country;
document.getElementById("missionLanguage").textContent = mission.language;
document.getElementById("missionClimate").textContent = mission.climate;
document.getElementById("missionTemp").textContent = mission.temperature;
document.getElementById("missionNotes").textContent = mission.notes;

}

loadMission();