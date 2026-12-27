
const API_URL = "http://localhost:3000/api/internships";

// GET - Fetch all internships
async function getInternships() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch internships");
    }

    return await response.json();
}

// POST - Add an internship
async function createInternship(internship) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(internship)
    });

    if (!response.ok) {
        throw new Error("Failed to add internship");
    }

    return await response.json();
}

// PUT - Update an internship
async function updateInternship(id, internship) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(internship)
    });

    if (!response.ok) {
        throw new Error("Failed to update internship");
    }

    return await response.json();
}

// DELETE - Delete an internship
async function deleteInternship(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete internship");
    }

    return await response.json();
}
