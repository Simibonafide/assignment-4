const express = require("express");
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const fs = require("fs");

const app = express();
app.use(express.json());

app.use("/users", userRoutes);
app.use("/products", productRoutes);

app.listen(3007, () => {
    console.log('server running on port http://localhost:3007');
})