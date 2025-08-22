const express = require("express");
const axios = require("axios");
const xml2js = require("xml2js");

const app = express();
const PORT = 8000;

app.get("/getTimeStories", async (req, res) => {
  try {
    const response = await axios.get("https://time.com/feed");
    const xml = response.data;

    // Convert XML to JavaScript object
    const parser = new xml2js.Parser();
    parser.parseString(xml, (err, result) => {
      if (err) {
        return res.status(500).json({ error: "Error parsing feed" });
      }

      const items = result.rss.channel[0].item.slice(0, 6);
      const stories = items.map(item => ({
        title: item.title[0],
        link: item.link[0]
      }));

      res.json(stories);
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch feed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}/getTimeStories`);
});
