
// =====================================
// APPLYLOG — DASHBOARD FUNCTIONALITY
// =====================================


// 1. GET HTML ELEMENTS

const applicationForm = document.getElementById("application-form");
const applicationList = document.getElementById("application-list");

const searchInput = document.getElementById("search-input");
const statusFilter = document.getElementById("status-filter");

const themeToggle = document.getElementById("theme-toggle");
const addApplicationButton = document.getElementById("add-application-btn");


// 2. STORE APPLICATIONS

let applications = [];


// 3. LOAD APPLICATIONS FROM DATABASE

async function loadApplications() {
    try {
        applications = await getInternships();

        displayApplications();
        updateStatistics();

    } catch (error) {
        console.error("Error loading applications:", error);

        applicationList.innerHTML = "";

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "Unable to load applications. Please check your server.";

        row.appendChild(cell);
        applicationList.appendChild(row);
    }
}


// 4. ADD APPLICATION

applicationForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const company = document.getElementById("company").value.trim();
    const role = document.getElementById("role").value.trim();
    const status = document.getElementById("status").value;
    const deadline = document.getElementById("deadline").value;
    const url = document.getElementById("application-url").value.trim();
    // Validate required fields
if (!company || !role) {
    alert("Please enter both company name and job role.");
    return;
}

// Validate application URL if provided
if (url) {
    try {
        const parsedUrl = new URL(url);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            throw new Error("Invalid URL");
        }

    } catch (error) {
        alert("Please enter a valid application URL.");
        return;
    }
}

    const application = {
        company,
        role,
        status,
        deadline: deadline || null,
        url: url || null
    };

    try {
        await createInternship(application);

        applicationForm.reset();

        await loadApplications();

    } catch (error) {
        console.error("Error adding application:", error);
        alert("Unable to add application. Please try again.");
    }

});


// 5. DISPLAY APPLICATIONS

function displayApplications() {

    applicationList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedStatus = statusFilter.value;

    const filteredApplications = applications.filter(function(application) {

        const matchesSearch =
            application.company.toLowerCase().includes(searchText) ||
            application.role.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "all" ||
            application.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });


    if (filteredApplications.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;

        cell.textContent = applications.length === 0
            ? "No applications yet. Add your first opportunity."
            : "No matching applications found.";

        row.appendChild(cell);
        applicationList.appendChild(row);

        return;
    }


    filteredApplications.forEach(function(application) {

        const row = document.createElement("tr");

        // Company
        const companyCell = document.createElement("td");
        companyCell.textContent = application.company;

        // Role
        const roleCell = document.createElement("td");
        roleCell.textContent = application.role;

        // Status
        const statusCell = document.createElement("td");
        statusCell.textContent = application.status;

        // Deadline
        const deadlineCell = document.createElement("td");
        deadlineCell.textContent = application.deadline
            ? String(application.deadline).slice(0, 10)
            : "Not specified";

        // Actions
        const actionsCell = document.createElement("td");

        // Application link
        if (application.url) {

            const link = document.createElement("a");

            link.href = application.url;
            link.textContent = "Open";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            actionsCell.appendChild(link);
        }

        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function() {
            deleteApplication(application.id);
        });

        actionsCell.appendChild(deleteButton);


        row.appendChild(companyCell);
        row.appendChild(roleCell);
        row.appendChild(statusCell);
        row.appendChild(deadlineCell);
        row.appendChild(actionsCell);

        applicationList.appendChild(row);

    });

}


// 6. DELETE APPLICATION

async function deleteApplication(id) {

    const confirmed = confirm("Are you sure you want to delete this application?");

    if (!confirmed) {
        return;
    }

    try {
        await deleteInternship(id);

        await loadApplications();

    } catch (error) {
        console.error("Error deleting application:", error);
        alert("Unable to delete application. Please try again.");
    }

}


// 7. UPDATE DASHBOARD STATISTICS

function updateStatistics() {

    const totalApplications = applications.length;

    const totalInterviews = applications.filter(function(application) {
        return application.status === "Interview";
    }).length;

    const totalOffers = applications.filter(function(application) {
        return application.status === "Offer";
    }).length;

    const totalRejections = applications.filter(function(application) {
        return application.status === "Rejected";
    }).length;


    document.getElementById("total-applications").textContent = totalApplications;

    document.getElementById("total-interviews").textContent = totalInterviews;

    document.getElementById("total-offers").textContent = totalOffers;

    document.getElementById("total-rejections").textContent = totalRejections;

}


// 8. SEARCH APPLICATIONS

searchInput.addEventListener("input", function() {
    displayApplications();
});


// 9. FILTER APPLICATIONS

statusFilter.addEventListener("change", function() {
    displayApplications();
});


// 10. DAY AND NIGHT THEME

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-theme");

    const nightMode = document.body.classList.contains("dark-theme");

    themeToggle.setAttribute(
        "aria-label",
        nightMode ? "Switch to day theme" : "Switch to night theme"
    );

});


// 11. SCROLL TO APPLICATION FORM

addApplicationButton.addEventListener("click", function() {

    applicationForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    document.getElementById("company").focus();

});


// 12. INITIALIZE DASHBOARD

loadApplications();
