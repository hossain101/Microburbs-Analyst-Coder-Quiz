import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.static("public"));

app.get("/api/ethnicity", async (req, res) => {
  try {
    const response = await fetch(
      "https://www.microburbs.com.au/report_generator/api/property/ethnicity?id=GANSW704074813",
      {
        method: "GET",
        headers: {
          "Authorization": "Bearer test",
          "Content-Type": "application/json"
        }
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
