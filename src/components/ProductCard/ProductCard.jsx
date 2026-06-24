import { Link } from "react-router-dom";
import styles from "./ProductCard.module.css";

export default function ProductCard ({product}) {
    return(
        <Link to={`/product/${product.id}`} className={styles.card}>
        <img src={product.image} alt={product.title} />
        <h4>{product.title}</h4>
        <p>${product.price}</p>
        </Link>
    ) ; 
}