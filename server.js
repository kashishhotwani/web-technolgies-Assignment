const express = require("express");
const app = express();
const path = require("path");

// Serve static files from public
app.use(express.static("public"));

// Serve index.html for root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});