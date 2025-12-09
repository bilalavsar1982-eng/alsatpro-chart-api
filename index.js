const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("AlsatPro PROXY API ✔ Çalışıyor");
});

// ==============================
//   ANA GRAFİK ENDPOINT
// ==============================
app.get("/chart", async (req, res) => {
  try {
    const symbol = req.query.symbol || "XAUUSD";

    // Investing grafik sayfası
    const url = `https://www.investing.com/currencies/${symbol}-historical-data`;

    const html = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const $ = cheerio.load(html.data);
    let rows = [];

    // Investing tablosundan veri çekme
    $("table tbody tr").each((i, el) => {
      const tds = $(el).find("td");

      const date = $(tds[0]).text().trim();
      const price = $(tds[1]).text().trim().replace(",", "");

      if (!isNaN(price)) {
        rows.push({
          x: rows.length,
          y: Number(price)
        });
      }
    });

    rows = rows.reverse(); // Eski → Yeni sıraya
    res.json({ symbol, data: rows });

  } catch (err) {
    res.json({ error: err.toString() });
  }
});

// ==============================
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log("PROXY API ÇALIŞTI:", PORT));
