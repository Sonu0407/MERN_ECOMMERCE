import CreatePage from "./CreatePage";
import styles from "../styles/CreatePage.module.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const EditPage = () => {
  const [product, setProduct] = useState([]);
  const [updating, setUpdating] = useState(false);
  const { id } = useParams(); // give get string type by wrapping in {} or the type will be object without wrap.
  const navigate = useNavigate();

  // console.log(typeof id); // String

  useEffect(() => {
    const fetchProductById = async () => {
      try {
        const url =
          import.meta.env.MODE === "development"
            ? `http://localhost:3000/api/products/${id}`
            : `/api/products/${id}`;
        const response = await fetch(url, {
          method: "GET",
        });

        const data = await response.json();

        // check data
        if (response.ok) {
          setProduct(data.data);
          // toast.success("Fetched Product Details");
        }
        // console.log(data.data);
      } catch (error) {
        console.log("Error While Fetching Product By Id");
        // toast.error("Error in Fetching Product Details");
      }
    };

    fetchProductById();
  }, [id]);

  // update the product
  const HandleUpdate = async () => {
    // checks
    if (!product.name || !product.price || !product.image) {
      toast.error("All the fields are required");
      return;
    }
    // update func
    try {
      setUpdating(true);
      const url =
        import.meta.env.MODE === "development"
          ? `http://localhost:3000/api/products/${id}`
          : `/api/products/${id}`;
      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: product.name,
          price: product.price,
          image: product.image,
        }),
      });

      const data = await response.json();

      // console.log(data.data);
      if (response.ok) {
        navigate("/");
        toast.success("Updated Product Successfully");
      }
    } catch (error) {
      console.log("Error While Updating Product By Id");
      toast.error("Error in Updating Product");
    }
  };

  return (
    <div className={styles.createPageContainer}>
      <div className={styles.createPageContent}>
        <h1 className={styles.createPagetitle}>
          <Link to={"/"}>
            <IoMdArrowRoundBack size={36} className={styles.arrowBackIcon} />
          </Link>
          Edit Your Product Here
        </h1>
        <div className={styles.createPageInputs}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            placeholder="Product Name"
            name="name"
            value={product.name}
            onChange={(e) =>
              setProduct({
                ...product,
                name: e.target.value,
              })
            } // Keep everything same, only change this one field.
          />
          <label htmlFor="name">Price</label>
          <input
            type="text"
            placeholder="Price"
            name="price"
            value={product.price}
            onChange={(e) => setProduct({ ...product, price: e.target.value })} // Keep everything same, only change this one field.
          />
          <label htmlFor="name">Image</label>
          <input
            type="text"
            placeholder="Image URL"
            name="image"
            value={product.image}
            onChange={(e) => setproduct({ ...product, image: e.target.value })} // Keep everything same, only change this one field.
          />
        </div>
        <div className={styles.createPageAction}>
          <button onClick={HandleUpdate} disabled={updating}>
            {updating ? "Updating..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditPage;
