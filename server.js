const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const DATA_FILE = "expenses.json";

// Get all expenses
app.get("/expenses", (req, res) => {
    const data = fs.readFileSync(DATA_FILE);
    res.json(JSON.parse(data));
});

// Add new expense
app.post("/expenses", (req, res) => {
    const { name, amount } = req.body;
    const data = JSON.parse(fs.readFileSync(DATA_FILE));

    const newExpense = {
        id: Date.now(),
        name,
        amount
    };

    data.push(newExpense);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

    res.json(newExpense);
});

// Delete expense
app.delete("/expenses/:id", (req, res) => {
    const id = Number(req.params.id);
    let data = JSON.parse(fs.readFileSync(DATA_FILE));

    data = data.filter(exp => exp.id !== id);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
