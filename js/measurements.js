// ------------------------------
// Measurements Tool Script
// ------------------------------

const form = document.getElementById("measurement-form");
const resultsDiv = document.getElementById("results");
const missionSelect = document.getElementById("mission");
const climateSelect = document.getElementById("climate");

let missionsData = [];

// Load missions for the mission selector dropdown
async function loadMissions(){
    try {
        const response = await fetch("data/missions.json");
        const data = await response.json();
        missionsData = data.missions;

        missionsData.forEach(mission => {
            const option = document.createElement("option");
            option.value = mission.name;
            option.textContent = mission.name;
            option.dataset.climate = mission.climate.toLowerCase();
            missionSelect.appendChild(option);
        });
    } catch (error) {
        console.error("Error loading missions:", error);
    }
}

loadMissions();

// Auto-fill climate based on selected mission
missionSelect.addEventListener("change", (e)=>{
    const selected = e.target.selectedOptions[0];
    const climate = selected.dataset.climate;
    if(climate){
        climateSelect.value = climate;
    }
});

// Form submit event
form.addEventListener("submit", (e)=>{
    e.preventDefault();

    const gender = document.getElementById("gender").value;
    const height = parseInt(document.getElementById("height").value);
    const chest = parseInt(document.getElementById("chest").value);
    const waist = parseInt(document.getElementById("waist").value);
    const sleeve = parseInt(document.getElementById("sleeve").value);
    const inseam = parseInt(document.getElementById("inseam").value);
    const climate = climateSelect.value;

    // ----------------------
    // Calculate Sizes
    // ----------------------
    let shirtSize = "", pantsSize = "", dressSize = "";

    if(gender === "male"){
        // Elders
        shirtSize = "Medium";
        pantsSize = "32";

        if (chest > 44 || height > 72) shirtSize = "Large";
        if (chest > 50 || height > 78) shirtSize = "XL";

        if (waist > 36 || inseam > 34) pantsSize = "34";
        if (waist > 40 || inseam > 36) pantsSize = "36";
    } else {
        // Sisters
        dressSize = "Medium";
        pantsSize = "32"; // optional for sisters who use pants

        if (chest > 40 || waist > 32) dressSize = "Large";
        if (chest > 44 || waist > 36) dressSize = "XL";

        if (waist > 36 || inseam > 34) pantsSize = "34";
        if (waist > 40 || inseam > 36) pantsSize = "36";
    }

    // ----------------------
    // Climate advice
    // ----------------------
    let climateNote = "";
    if(climate === "cold") climateNote = "Consider layering and heavier fabrics.";
    if(climate === "hot") climateNote = "Choose lightweight, breathable fabrics.";
    if(climate === "temperate") climateNote = "Standard fabrics work well.";

    // ----------------------
    // Build HTML output
    // ----------------------
    let output = "<h3>Recommended Sizes:</h3>";

    if(gender === "male"){
        output += `<p><strong>Shirt Size:</strong> ${shirtSize}</p>`;
        output += `<p><strong>Pants Size:</strong> ${pantsSize}</p>`;
    } else {
        output += `<p><strong>Dress Size:</strong> ${dressSize}</p>`;
        output += `<p><strong>Pants Size (optional):</strong> ${pantsSize}</p>`;
    }

    output += `<p><em>${climateNote}</em></p>`;

    // ----------------------
    // Fabric images
    // ----------------------
    let fabricImg = "";
    if(gender === "male"){
        if(climate === "hot") fabricImg = "assets/images/male_hot.jpg";
        if(climate === "temperate") fabricImg = "assets/images/male_temperate.jpg";
        if(climate === "cold") fabricImg = "assets/images/male_cold.jpg";
    } else {
        if(climate === "hot") fabricImg = "assets/images/female_hot.jpg";
        if(climate === "temperate") fabricImg = "assets/images/female_temperate.jpg";
        if(climate === "cold") fabricImg = "assets/images/female_cold.jpg";
    }

    if(fabricImg){
        output += `<img src="${fabricImg}" alt="Recommended fabrics" style="margin-top:15px; max-width:100%;">`;
    }

    // ----------------------
    // Shopping Links
    // ----------------------
    let shoppingLinks = "";
    if(gender === "male"){
        shoppingLinks = `
        <p><strong>Suggested Stores for Elders:</strong></p>
        <ul>
            <li><a href="https://www.macys.com" target="_blank">Macy’s Dress Shirts</a></li>
            <li><a href="https://www.brooksbrothers.com" target="_blank">Brooks Brothers</a></li>
            <li><a href="https://www.jcpenney.com" target="_blank">JCPenney Men’s Slacks</a></li>
        </ul>`;
    } else {
        shoppingLinks = `
        <p><strong>Suggested Stores for Sisters:</strong></p>
        <ul>
            <li><a href="https://www.modestclothing.com" target="_blank">ModestClothing.com</a></li>
            <li><a href="https://www.everlane.com" target="_blank">Everlane Dresses</a></li>
            <li><a href="https://www.landsend.com" target="_blank">Lands’ End</a></li>
        </ul>`;
    }

    output += shoppingLinks;

    // ----------------------
    // Display results
    // ----------------------
    resultsDiv.innerHTML = output;
});