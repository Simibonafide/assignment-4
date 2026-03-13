const express = require("express");
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const logger = require("./middlewares/logger.middleware");

const app = express();
app.use(express.json());

app.use("/users", logger, userRoutes);
app.use("/products", logger, productRoutes);

app.listen(3000, () => {
    console.log('server running on port http://localhost:3000');
})