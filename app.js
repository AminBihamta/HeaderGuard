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

app.get("/api/scan", async (req, res) => {
  try {
    const url = req.query.url;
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
