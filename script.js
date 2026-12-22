const toggleBtn = document.getElementById("toggleBtn");
const commandsSection = document.getElementById("commandsSection");

toggleBtn.addEventListener("click", () => {
    commandsSection.classList.toggle("hidden");

    if (commandsSection.classList.contains("hidden")) {
        toggleBtn.textContent = "Show Essential Commands";
    } else {
        toggleBtn.textContent = "Hide Essential Commands";
    }
});