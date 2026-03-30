// Spiritual Hub Checklist Script
const tasks = document.querySelectorAll("#spiritual-tasks input[type='checkbox'], .mission-focused input[type='checkbox']");
const resetBtn = document.getElementById("resetChecklist");

// Load saved states
tasks.forEach(task => {
    const saved = localStorage.getItem(task.id);
    if(saved === "true") task.checked = true;

    task.addEventListener("change", () => {
        localStorage.setItem(task.id, task.checked);
    });
});

// Reset all checklist items
resetBtn.addEventListener("click", () => {
    tasks.forEach(task => {
        task.checked = false;
        localStorage.setItem(task.id, false);
    });
});