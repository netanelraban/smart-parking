
const express = require("express");
const { redisClient, connectRedis } = require("./redis");

const app = express();
const PORT = 3000;

app.use(express.json());

const VEHICLES_SET = "parking:vehicles";

// Health Check
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        service: "Smart Parking API"
    });
});

// GET - Retrieve all vehicles
app.get("/api/vehicles", async (req, res) => {
    try {
        const plates = await redisClient.sMembers(VEHICLES_SET);

        const vehicles = await Promise.all(
            plates.map(async (plate) => {
                return await redisClient.hGetAll(`vehicle:${plate}`);
            })
        );

        res.json({
            count: vehicles.length,
            vehicles
        });

    } catch (error) {
        res.status(500).json({ error: "Failed to retrieve vehicles" });
    }
});

// POST - Add a new vehicle
app.post("/api/entries", async (req, res) => {
    try {
        const { plate } = req.body;

        if (!plate || typeof plate !== "string" || !plate.trim()) {
            return res.status(400).json({
                error: "License plate is required"
            });
        }

        const normalizedPlate = plate.trim();

        const exists = await redisClient.sIsMember(
            VEHICLES_SET,
            normalizedPlate
        );

        if (exists) {
            return res.status(409).json({
                error: "Vehicle already inside"
            });
        }

        const newVehicle = {
            plate: normalizedPlate,
            entry_time: new Date().toISOString(),
            status: "Inside"
        };

        await redisClient.hSet(
            `vehicle:${normalizedPlate}`,
            newVehicle
        );

        await redisClient.sAdd(
            VEHICLES_SET,
            normalizedPlate
        );

        res.status(201).json({
            message: "Vehicle added successfully",
            vehicle: newVehicle
        });

    } catch (error) {
        res.status(500).json({ error: "Failed to add vehicle" });
    }
});

// DELETE - Remove a vehicle
app.delete("/api/vehicles/:plate", async (req, res) => {
    try {
        const plate = req.params.plate;

        const exists = await redisClient.sIsMember(
            VEHICLES_SET,
            plate
        );

        if (!exists) {
            return res.status(404).json({
                error: "Vehicle not found"
            });
        }

        await redisClient.sRem(VEHICLES_SET, plate);
        await redisClient.del(`vehicle:${plate}`);

        res.json({
            message: "Vehicle removed successfully",
            plate
        });

    } catch (error) {
        res.status(500).json({ error: "Failed to remove vehicle" });
    }
});

// Start server after Redis connection
async function startServer() {
    try {
        await connectRedis();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Smart Parking API running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start application:", error);
        process.exit(1);
    }
}

startServer();
