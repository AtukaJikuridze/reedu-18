const { isValidObjectId } = require("mongoose");
const productModel = require("../models/product.model");

const fetchAllProduct = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  let limit = parseInt(req.query.limit) || 5;
  limit = limit > 5 ? 5 : limit;

  const allProducts = await productModel.find();

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const paginatedProducts = allProducts.slice(startIndex, endIndex);

  res.json({
    message: "data fetched succesfully",
    data: paginatedProducts,
  });
};

const addProduct = async (req, res) => {
  const { name, price, category, description } = req.body;
  const existingName = await productModel.findOne({ name: name });
  if (existingName)
    res.status(400).json({
      message: "product name already exist",
      data: null,
    });

  if (!name || !price || !category)
    res.status(400).json({
      message: "name price and category are required fields",
      data: null,
    });

  if (price < 2 || price > 4000)
    res.status(400).json({
      message: "required price between 2 - 4000",
      data: null,
    });

  const createUser = await productModel.create({
    name,
    price,
    category,
    description,
  });

  res.json({
    message: "created succesfully",
    data: createUser,
  });
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id))
    res.status(404).json({
      message: "invalid id",
      data: null,
    });

  const deletedProduct = await productModel.findByIdAndDelete(id);

  if (!deletedProduct)
    res.status(404).json({
      message: "product does not exist",
      data: null,
    });

  res.json({
    message: "deleted succesfully",
    data: deletedProduct,
  });
};

const editProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, category, description } = req.body;

  if (!name || !price || !category)
    return res.status(400).json({
      message: "name, price, and category are required fields",
      data: null,
    });

  if (!isValidObjectId(id)) {
    return res.status(404).json({
      message: "Invalid ID",
      data: null,
    });
  }

  const existingName = await productModel.findOne({ 
    name: name, 
    _id: { $ne: id }
  });
  
  if (existingName)
    return res.status(400).json({
      message: "Product name already exists",
      data: null,
    });

  if (price < 2 || price > 4000)
    return res.status(400).json({
      message: "Price must be between 2 and 4000",
      data: null,
    });

  const updatedProduct = await productModel.findByIdAndUpdate(
    id,
    { name, price, category, description },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedProduct) {
    return res.status(404).json({
      message: "Product does not exist",
      data: null,
    });
  }

  res.json({
    message: "Updated successfully",
    data: updatedProduct,
  });
};


module.exports = { fetchAllProduct, addProduct, deleteProduct, editProduct };
