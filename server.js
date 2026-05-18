const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = 8081;

app.get("/", (req, res) => {
    res.send("Server is running...");
});

app.get("/api/users", (req, res) => {
    res.json([
        { id: 1, name: "Varun" },
        { id: 2, name: "John" }
    ]);
});

app.post("/api/users", (req, res) => {
    const data = req.body;

    console.log(data);

    res.json({
        message: "Data received successfully",
        data
    });
});

app.put("/api/users/:id", (req, res) => {
    const id = req.params.id;
    const updatedData = req.body;

    res.json({
        message: `User ${id} updated`,
        updatedData
    });
});

app.delete("/api/users/:id", (req, res) => {
    const id = req.params.id;

    res.json({
        message: `User ${id} deleted`
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});