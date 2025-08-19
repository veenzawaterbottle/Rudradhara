
// RudraDhara Website - Updated with Products & Contact Page
const express = require("express");
const app = express();
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index", { title: "Welcome to RudraDhara" });
});

app.get("/products", (req, res) => {
  res.render("products", { title: "Our Divine Products – RudraDhara" });
});

app.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact Us – RudraDhara" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
