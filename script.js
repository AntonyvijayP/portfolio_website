document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        document.querySelector(link.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

function openProject(project) {
    const modal = document.getElementById("projectModal");
    const text = document.getElementById("projectText");

    if (project === "event") {
        text.innerHTML = `
        <h2>Event Management System</h2>
        <ul>
            <li>Responsive system using HTML and CSS</li>
            <li>Showcases packages, offers, and event details</li>
            <li>Online enquiry/contact form</li>
            <li>Mobile responsive and clean UI</li>
        </ul>`;
    }

    if (project === "rpa") {
        text.innerHTML = `
        <h2>Validate User Input (RPA)</h2>
        <ul>
            <li>Automatic user data validation</li>
            <li>Reduces human error</li>
            <li>Saves time by automating tasks</li>
            <li>Ensures data consistency</li>
        </ul>`;
    }

    modal.style.display = "flex";
}

function closeProject() {
    document.getElementById("projectModal").style.display = "none";
}