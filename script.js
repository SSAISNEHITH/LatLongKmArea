// Change this URL if your Spring Boot application uses a different port or endpoint.
const API_BASE = "http://localhost:8080/search";

const searchForm = document.getElementById("searchForm");
const searchBtn = document.getElementById("searchBtn");
const buttonText = document.getElementById("buttonText");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");
const tableWrap = document.getElementById("tableWrap");
const resultsBody = document.getElementById("resultsBody");
const resultCount = document.getElementById("resultCount");

searchForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const latitude = Number(document.getElementById("latitude").value);
    const longitude = Number(document.getElementById("longitude").value);
    const km = Number(document.getElementById("km").value);

    if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
        showMessage("Invalid latitude", "Enter a latitude between -90 and 90.", true);
        return;
    }

    if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
        showMessage("Invalid longitude", "Enter a longitude between -180 and 180.", true);
        return;
    }

    if (!Number.isFinite(km) || km <= 0) {
        showMessage("Invalid radius", "Enter a radius greater than zero kilometres.", true);
        return;
    }

    const params = new URLSearchParams({
        latitude: latitude,
        longitude: longitude,
        km: km
    });

    setLoading(true);
    tableWrap.hidden = true;
    resultCount.textContent = "Searching...";

    try {
        const response = await fetch(`${API_BASE}?${params.toString()}`);

        if (!response.ok) {
            throw new Error(`Server returned status ${response.status}`);
        }

        const people = await response.json();

        if (!Array.isArray(people)) {
            throw new Error("The API response was not a list. Check your backend response.");
        }

        displayResults(people);
    } catch (error) {
        console.error("Search error:", error);
        resultCount.textContent = "0 found";

        if (error instanceof TypeError) {
            showMessage(
                "Could not connect to the backend",
                "Make sure your Spring Boot application is running on port 8080 and CORS allows this frontend.",
                true
            );
        } else {
            showMessage("Search failed", error.message, true);
        }
    } finally {
        setLoading(false);
    }
});

function displayResults(people) {
    resultsBody.innerHTML = "";
    resultCount.textContent = `${people.length} found`;

    if (people.length === 0) {
        tableWrap.hidden = true;
        showMessage(
            "No people found in this radius",
            "Try increasing the radius or changing the starting coordinates."
        );
        return;
    }

    people.forEach(function (person) {
        const row = document.createElement("tr");

        addCell(row, person.name);
        addCell(row, person.area);

        const distanceCell = document.createElement("td");
        const distancePill = document.createElement("span");
        distancePill.className = "distance-pill";
        distancePill.textContent = `${formatValue(person.distance)} km`;
        distanceCell.appendChild(distancePill);
        row.appendChild(distanceCell);

        addCell(row, person.phone);
        addCell(row, person.latitude);
        addCell(row, person.longitude);

        resultsBody.appendChild(row);
    });

    message.hidden = true;
    tableWrap.hidden = false;
}

function addCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value === null || value === undefined ? "-" : value;
    row.appendChild(cell);
}

function formatValue(value) {
    if (value === null || value === undefined || value === "") {
        return "-";
    }

    const number = Number(value);
    return Number.isFinite(number) ? number.toFixed(2) : value;
}

function showMessage(title, description, isError = false) {
    tableWrap.hidden = true;
    message.hidden = false;
    message.className = isError ? "message error" : "message empty-state";
    message.innerHTML = "";

    const heading = document.createElement("h4");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    message.appendChild(heading);
    message.appendChild(paragraph);
}

function setLoading(loading) {
    searchBtn.disabled = loading;
    buttonText.textContent = loading ? "Searching..." : "Search nearby people";
}

resetBtn.addEventListener("click", function () {
    document.getElementById("latitude").value = "13.6288";
    document.getElementById("longitude").value = "79.4192";
    document.getElementById("km").value = "10";

    resultsBody.innerHTML = "";
    resultCount.textContent = "0 found";
    tableWrap.hidden = true;
    message.hidden = false;
    message.className = "message empty-state";
    message.innerHTML = `
        <div class="empty-icon">⌖</div>
        <h4>Ready when you are</h4>
        <p>Enter your coordinates and select Search to view matching people.</p>
    `;
});
