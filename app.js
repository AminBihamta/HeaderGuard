const express = require("express");
const app = express();
const port = 3000;

app.use(express.static("public"));

const securityHeaders = [
  "strict-transport-security",
  "content-security-policy",
  "x-content-type-options",
  "x-frame-options",
  "referrer-policy",
  "permissions-policy",
];

function parseScanURL(input) {
  if (typeof input != "string") return null;
  try {
    const url = new URL(input);

    if (url.protocol != "http:" && url.protocol != "https:") {
      return null;
    }

    if (url.username || url.password) {
      return null;
    }

    return url;
  } catch {
    return null;
  }
}

app.get("/api/scan", async (req, res) => {
  try {
    const url = parseScanURL(req.query.url);
    if (url === null) {
      return res.status(400).json({error: "Enter a valid HTTP or HTTPS URL."})
    }

    const response = await fetch(url);
    let result = {};
    securityHeaders.forEach((item) => {
      let data = {};
      data.present = response.headers.has(item);
      if (response.headers.has(item)) {
        data.value = response.headers.get(item);
      } else {
        data.value = null;
      }
      result[item] = data;
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`HeaderGuard is running on port ${port}`);
});
