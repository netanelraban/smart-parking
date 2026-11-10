const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

let vehicles = [];

app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        service: "Smart Parking API"
    });
});

app.get("/api/vehicles", (req, res) => {

    res.json({
        count: vehicles.length,
        vehicles: vehicles
    });

});

app.post("/api/entries", (req, res) => {

    const { plate } = req.body;

    if (!plate || typeof plate !== "string" || !plate.trim()) {
        return res.status(400).json({
            error: "License plate is required"
        });
    }

    const normalizedPlate = plate.trim();

    const existingVehicle = vehicles.find(
        vehicle => vehicle.plate === normalizedPlate
    );

    if (existingVehicle) {
        return res.status(409).json({
            error: "Vehicle already inside"
        });
    }

    const newVehicle = {
        plate: normalizedPlate,
        entry_time: new Date().toISOString(),
        status: "Inside"
    };

    vehicles.push(newVehicle);

    res.status(201).json({
        message: "Vehicle added successfully",
        vehicle: newVehicle
    });

});

app.delete("/api/vehicles/:plate", (req, res) => {

    const plate = req.params.plate;

    const vehicleIndex = vehicles.findIndex(
        vehicle => vehicle.plate === plate
    );

    if (vehicleIndex === -1) {
        return res.status(404).json({
            error: "Vehicle not found"
        });
    }

    vehicles.splice(vehicleIndex, 1);

    res.json({
        message: "Vehicle removed successfully",
        plate: plate
    });

});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Parking API running on port ${PORT}`);
});