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
//   ANA GRAFİK ENDPOINT (1H - 1M - 1Y)
// ==============================
app.get("/chart", async (req, res) => {
  try {
    const symbol = (req.query.symbol || "XAUUSD").toLowerCase();
    const range = Number(req.query.range || 30); 
    // 7 → 1 Hafta
    // 30 → 1 Ay
    // 365 → 1 Yıl

    // Investing URL
    const url = `https://www.investing.com/currencies/${symbol}-historical-data`;

    const html = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
      }
    });

    const $ = cheerio.load(html.data);
    let rows = [];

    $("table tbody tr").each((i, el) => {
      const tds = $(el).find("td");

      const date = $(tds[0]).text().trim();
      const price = $(tds[1]).text().trim().replace(",", "");

      if (!isNaN(price) && price !== "") {
        rows.push({
          date: date,
          x: rows.length,
          y: Number(price)
        });
      }
    });

    // Veri ters geldiği için normalize et
    rows = rows.reverse();

    // RANGE kırpma
    if (range === 7) {
      rows = rows.slice(-7);
    } else if (range === 30) {
      rows = rows.slice(-30);
    } else if (range === 365) {
      rows = rows.slice(-365);
    }

    res.json({
      symbol: symbol,
      count: rows.length,
      data: rows
    });

  } catch (err) {
    res.json({
      error: true,
      message: err.toString()
    });
  }
});

// ==============================
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log("PROXY API ÇALIŞTI:", PORT));
