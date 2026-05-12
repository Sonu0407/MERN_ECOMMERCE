import styles from "../styles/HomePage.module.css";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { data, Link } from "react-router-dom";
import EditPage from "./EditPage";
import ProductsNoteFound from "../components/ProductsNoteFound";

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProductsFromDataBase = async () => {
      try {
        const url =
          import.meta.env.MODE === "development"
            ? "http://localhost:3000/api/products"
            : "/api/products";
        const response = await fetch(url, {
          method: "GET",
        });
        const data = await response.json();

        console.log(data.data);
        // checking
        if (response.ok) {
          setProducts(data.data);
          // toast.success("Products Fetched Successfully");
        }
      } catch (error) {
        console.log("Error while fetching products from database", error);
        // toast.error("Failed Fetching Products");
      } finally {
        setLoading(false);
      }
    };

    // function call
    fetchProductsFromDataBase();
  }, []);

  // Delete func
  const HandleDelete = async (id, productName) => {
    if (!window.confirm(`Are you sure to Delete ${productName} product`)) {
      return;
    }

    try {
      const url =
        import.meta.env.MODE === "development"
          ? `http://localhost:3000/api/products/${id}`
          : `/api/products/${id}`;
      const response = await fetch(url, {
        method: "DELETE",
      });

      const data = await response.json();
      console.log(data.data);
      if (response.ok) {
        toast.success("Product Deleted Succesfully");
        setProducts((prev) => prev.filter((product) => product._id !== id));
      }
    } catch (error) {
      console.log("Error while Deleting the product", error);
      toast.error("Cannot Delete The Product");
    }
  };

  return (
    <div>
      {loading && (
        <div className={styles.productLoading}>Loading Products...</div>
      )}
      {products.length === 0 && <ProductsNoteFound />}
      {products.length > 0 && (
        <div className={styles.productBox}>
          {products.map((product) => (
            <div className={styles.productContent} key={product._id}>
              <img
                src={product.image}
                height={250}
                width={400}
                className={styles.productImage}
              />
              <div className={styles.productDescription}>
                <p>{product.name}</p>
                <p>{product.price}</p>
                <div className={styles.productBoxActions}>
                  <Link
                    style={{ textDecoration: "none", color: "white" }}
                    to={`/edit/${product._id}`}
                  >
                    <button className={styles.editBtn}>Edit</button>
                  </Link>
                  <button
                    onClick={() =>
                      HandleDelete(`${product._id}`, `${product.name}`)
                    }
                    className={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
