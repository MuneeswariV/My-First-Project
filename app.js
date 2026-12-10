// 1. Welcome Message
function showMessage() {
    alert("Welcome to My First Project!");
}

// 2. Load Website Data
async function loadProjectData() {
    try {
        const response = await fetch("data.json");
        const data = await response.json();

        console.log("Project Information:", data);

        // Display project title if element exists
        const title = document.getElementById("project-title");

        if (title) {
            title.textContent = data.projectName;
        }

        // Display project description
        const description = document.getElementById("project-description");

        if (description) {
            description.textContent = data.description;
        }

    } catch (error) {
        console.error("Error loading JSON data:", error);
    }
}

// 3. Run when page loads
document.addEventListener("DOMContentLoaded", () => {
    loadProjectData();
});