const express = require("express");
const connectToDB = require("./connectToMongoDB");
const productsRoute = require("./routes/products.route");

const PORT = 3030;
const app = express();
app.use(express.json());
connectToDB();

app.use("/products", productsRoute);
app.listen(PORT, () => {
  console.log(`listen on ${PORT}`);
});
