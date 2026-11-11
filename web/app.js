const CAPACITY = 20;
const API_URL = "/api";

const vehicleCount = document.getElementById("vehicle-count");
const availableSpaces = document.getElementById("available-spaces");
const capacityElement = document.getElementById("capacity");
const vehiclesTable = document.getElementById("vehicles-table");
const parkingAlert = document.getElementById("parking-alert");
const connectionStatus = document.getElementById("connection-status");

let previousVehicles = null;
let specialEventTimeout = null;

const specialEvent = document.getElementById("special-event");

function showSpecialEvent() {

    specialEvent.classList.remove("hidden");

    clearTimeout(specialEventTimeout);

    specialEventTimeout = setTimeout(() => {
        specialEvent.classList.add("hidden");
    }, 10000);
}

capacityElement.textContent = CAPACITY;

async function loadVehicles() {
    try {
        const response = await fetch(`${API_URL}/vehicles`);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

                // Check for newly arrived special vehicle
        const currentPlates = data.vehicles.map(vehicle =>
            vehicle.plate.trim()
        );

        if (previousVehicles !== null) {

            const newVehicles = currentPlates.filter(
                plate => !previousVehicles.includes(plate)
            );

            if (newVehicles.includes("6767")) {
                showSpecialEvent();
            }
        }

        previousVehicles = currentPlates;

        updateDashboard(data.vehicles);

        connectionStatus.textContent = "Connected";
        connectionStatus.style.color = "green";

    } catch (error) {
        connectionStatus.textContent = "Disconnected";
        connectionStatus.style.color = "red";

        console.error("Failed to load vehicles:", error);
    }
}

function updateDashboard(vehicles) {
    const count = vehicles.length;
    const available = Math.max(0, CAPACITY - count);

    vehicleCount.textContent = count;
    availableSpaces.textContent = available;

    parkingAlert.classList.toggle("hidden", count < CAPACITY);

    vehiclesTable.replaceChildren();

    if (count === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = "No vehicles currently inside";

        row.appendChild(cell);
        vehiclesTable.appendChild(row);
        return;
    }

    vehicles.forEach((vehicle) => {
        const row = document.createElement("tr");

        const plateCell = document.createElement("td");
        plateCell.textContent = vehicle.plate;

        const timeCell = document.createElement("td");
        timeCell.textContent = new Date(
            vehicle.entry_time
        ).toLocaleString();

        const statusCell = document.createElement("td");
        statusCell.textContent = vehicle.status;

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Exit";
        deleteButton.addEventListener("click", () => {
            removeVehicle(vehicle.plate);
        });

        actionCell.appendChild(deleteButton);

        row.append(
            plateCell,
            timeCell,
            statusCell,
            actionCell
        );

        vehiclesTable.appendChild(row);
    });
}

async function removeVehicle(plate) {
    try {
        const response = await fetch(
            `${API_URL}/vehicles/${encodeURIComponent(plate)}`,
            { method: "DELETE" }
        );

        if (!response.ok) {
            throw new Error("Failed to remove vehicle");
        }

        await loadVehicles();

    } catch (error) {
        console.error("Failed to remove vehicle:", error);
        alert("Could not remove vehicle");
    }
}

// Initial load
loadVehicles();

// Refresh dashboard every 3 seconds
setInterval(loadVehicles, 3000);