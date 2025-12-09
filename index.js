const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("AlsatPro Chart API Çalışıyor ✔");
});

// ÜCRETSİZ FRANKFURTER API → TÜM KRİPTOLAR, ALTIN, GÜMÜŞ, DÖVİZ VAR
app.get("/history", async (req, res) => {
  try {
    const symbol = req.query.symbol || "XAU";
    const days = req.query.days || 30;

    const url = `https://api.frankfurter.app/${days}..today?from=${symbol}&to=TRY`;

    const r = await axios.get(url);

    res.json(r.data);
  } catch (err) {
    res.json({ error: err.toString() });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log("API çalıştı:", PORT));
