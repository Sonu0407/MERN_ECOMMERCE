import { FaShoppingBag } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { MdLightMode } from "react-icons/md";
import { Link } from "react-router-dom";
// css
import styles from "../styles/NavBar.module.css";

const NavBar = () => {
  return (
    <div className={styles.navbar}>
      <div className={styles.navbarContainer}>
        <FaShoppingBag className={styles.shoppingIcon} />
        <h2 className={styles.navbarContainerLogo}>Product Store</h2>
        <div>
          <span className={styles.navbarCategory}>
            Category <FaChevronDown />
          </span>
        </div>
        <Link to={"/create"} className={styles.navbarCreate}>
          <span className={styles.navbarCreateSpan}>
            Create <FaPlus />
          </span>
        </Link>
        <div>
          {/* write the code dark mode and light code here */}
          <MdLightMode className={styles.navbarToggle} />
        </div>
      </div>
    </div>
  );
};

export default NavBar;
