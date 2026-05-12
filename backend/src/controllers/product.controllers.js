import mongoose from "mongoose";
import Product from "../models/product.models.js";

export const getAllProducts = async (req, res) => {
  try {
    const response = await Product.find().sort({ createdAt: -1 }); // finds all and returns it
    res.status(200).json({ success: true, data: response });
  } catch (error) {
    console.error("Error in getting all products", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getProductById = async (req, res) => {
  const id = req.params.id;

  // if id is there or not
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Product ID" });
    }

    const findById = await Product.findById(id);

    if (!findById) {
      return res
        .status(404)
        .json({ success: false, message: "Product Not Found" });
    }

    return res.status(200).json({ success: true, data: findById });
  } catch (error) {
    console.error("Error in getting product by Id", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const createProduct = async (req, res) => {
  const product = req.body; // user will send this data

  // check if empty or no
  if (!product.name || !product.price || !product.image) {
    return res
      .status(400)
      .json({ success: false, message: "Please provide all fields" });
  }
  // creating new product
  const newProduct = new Product(product);

  try {
    // saving new Product
    await newProduct.save();
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error("Error in create product:", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// update the product
export const updateProduct = async (req, res) => {
  const id = req.params.id;
  const product = req.body;

  try {
    // step 1 validate first
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Product ID" });
    }

    // step 2 check if  product exists or not
    const findById = await Product.findById(id);

    if (!findById) {
      return res
        .status(404)
        .json({ success: false, message: "Product Not Found" });
    }

    // step 3 update
    const response = await Product.findByIdAndUpdate(id, product, {
      new: true,
    });
    res.status(201).json({
      success: true,
      data: response,
      message: "Product Updated Successfully",
    });
  } catch (error) {
    console.error("Error in updating the product", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// delete the product
export const deleteProduct = async (req, res) => {
  const id = req.params.id;

  try {
    // checking valid
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid Product ID" });
    }

    // checking existing or not
    const findById = await Product.findById(id);

    // check if id is valid or not
    if (!findById) {
      return res
        .status(404)
        .json({ success: false, message: "Product Not Found" });
    }

    const response = await Product.findByIdAndDelete(id);
    res.status(201).json({
      success: true,
      data: response,
      message: "Product Deleted Successfully",
    });
  } catch (error) {
    console.error("Error in deleting the product", error.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
