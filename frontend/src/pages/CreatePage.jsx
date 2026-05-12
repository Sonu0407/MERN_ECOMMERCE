import { useState } from "react";
import styles from "../styles/CreatePage.module.css";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const CreatePage = () => {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productImage, setProductImage] = useState("");
  const navigate = useNavigate();

  const addProduct = async () => {
    // checks for input fields
    if (!productName || !productPrice || !productImage) {
      toast.error("All fields are required");
      return;
    }
    // POST request
    try {
      const url =
        import.meta.env.MODE === "development"
          ? "http://localhost:3000/api/products"
          : "/api/products";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: productName,
          price: productPrice,
          image: productImage,
        }),
      });

      const data = await response.json();

      // console.log(data.data);

      if (response.ok) {
        toast.success("Product Added Successfully");
        navigate("/");
      }
    } catch (error) {
      console.log("Error while Adding the Product", error);
      toast.error("Failed To Add Product");
    }
  };

  return (
    <div className={styles.createPageContainer}>
      <div className={styles.createPageContent}>
        <h1 className={styles.createPagetitle}>
          <Link to={"/"}>
            <IoMdArrowRoundBack size={36} className={styles.arrowBackIcon} />
          </Link>
          Create Your Product Here
        </h1>
        <div className={styles.createPageInputs}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            placeholder="Product Name"
            name="name"
            onChange={(e) => setProductName(e.target.value)}
          />
          <label htmlFor="name">Price</label>
          <input
            type="text"
            placeholder="Price"
            name="price"
            onChange={(e) => setProductPrice(e.target.value)}
          />
          <label htmlFor="name">Image</label>
          <input
            type="text"
            placeholder="Image URL"
            name="image"
            onChange={(e) => setProductImage(e.target.value)}
          />
        </div>
        <div className={styles.createPageAction}>
          <button onClick={addProduct}>Add Product</button>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
