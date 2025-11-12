console.log("Mi primera app en express.js");
require("dotenv").config();
const express = require("express");
const { corsMiddleware } = require("./shared/middleware/cors");
const { testConnection } = require("./config/database");
const { syncModels } = require('./shared/utils');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(corsMiddleware);

const initializeDatabase = async () => {
    await testConnection();
    await syncModels();
};

initializeDatabase();

app.get("/", (req, res) => {
    console.log( `sistema de login funcionando correctamente en el puerto${PORT}`);
    res.json({
        message: "Hola express esta funcionando con MySQL" ,
        timeStamp: new Date().toISOString(),
        status: "success"
    });
});

app.use("/api/v1", require("./routes/auth"));

const startServer = async () => {
    try {
        app.listen(PORT, () => {
            console.log(`Servidor en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Error starting server:", error);
    }
};

startServer();