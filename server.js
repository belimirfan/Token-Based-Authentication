const express = require("express");
const jwt = require("jsonwebtoken");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const PORT = 3000;
const SECRET_KEY = "mysecretkey";

// Dummy user
const user = {
  username: "admin",
  password: "1234",
};

// LOGIN API
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === user.username && password === user.password) {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: "1hr" });

    res.json({ token });
  } else {
    res.json({ message: "Invalid Login" });
  }
});

// VERIFY TOKEN
function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(403).send("Token Required");
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(401).send("Invalid Token");
    }

    req.user = user;
    next();
  });
}

// PROTECTED API
app.get("/profile", verifyToken, (req, res) => {
  res.send("Welcome " + req.user.username + ", this is protected data");
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:3000/login.html");
});
