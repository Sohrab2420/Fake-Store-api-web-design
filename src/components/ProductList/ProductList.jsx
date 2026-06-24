import styles from "./ProductList.module.css";
import ProductCard from "../ProductCard/ProductCard";

export default function ProductList({ products }) {
  return (
    <div className={styles.grid}>
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}