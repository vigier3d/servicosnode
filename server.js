const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static("public"));

// CLIMA + PREVISÃO (Open-Meteo)
app.get("/api/clima", async (req, res) => {
    try {
        const lat = -22.90;
        const lon = -43.20;

        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m`
        );

        const data = await response.json();
        res.json(data);

    } catch (err) {
        res.status(500).json({ erro: "Erro ao buscar clima" });
    }
});

// DÓLAR
app.get("/api/dolar", async (req, res) => {
    try {
        const response = await fetch(
            "https://economia.awesomeapi.com.br/json/last/USD-BRL"
        );

        const data = await response.json();
        res.json(data.USDBRL);

    } catch (err) {
        res.status(500).json({ erro: "Erro ao buscar dólar" });
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});