
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Function to serve HTML files
function serveHTML(fileName, res) {
    const filePath = path.join(__dirname, "public", fileName);

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error reading HTML file");
        }

        res.setHeader("Content-Type", "text/html");
        res.send(data);
    });
}

// Home route
app.get("/", (req, res) => {
    serveHTML("index.html", res);
});

// About route
app.get("/about", (req, res) => {
    serveHTML("about.html", res);
});

// Contact route
app.get("/contact", (req, res) => {
    serveHTML("contact.html", res);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
