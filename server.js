const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

app.use("/api", require("./routes/authRoutes"));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});