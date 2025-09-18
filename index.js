const express = require("express");
const axios = require("axios");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/weather", async (req, res) => {
  const { city, lat, lon, units } = req.query;

  if (!city && (!lat || !lon)) return res.status(400).json({ error: "Informe cidade ou coordenadas" });

  try {
    const apiKey = process.env.OPENWEATHER_KEY;
    let url = "";

    if (city) {
      url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${units || "metric"}&lang=pt_br&appid=${apiKey}`;
    } else {
      url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${units || "metric"}&lang=pt_br&appid=${apiKey}`;
    }

    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Erro ao obter dados do clima" });
  }
});

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
