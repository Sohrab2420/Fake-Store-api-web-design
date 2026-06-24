import { useEffect, useState } from "react";
import styles from "./Home.module.css";
import Filters from "../components/Filters/Filters";
import ProductList from "../components/ProductList/ProductList";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFilter] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("products");
    if (stored) {
      const parsed = JSON.parse(stored);
      setProducts(parsed);
      setFilter(parsed);
    }
    
    fetch("/FakeStore.json")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFilter(data);
        localStorage.setItem("products", JSON.stringify(data));
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.filtersSection}>
        <h1 className={styles.title}>Fake Store</h1>
        <Filters products={products} setFilterdProducts={setFilter} />
      </div>
      <div className={styles.productsSection}>
        <ProductList products={filtered} />
      </div>
    </div>
  );
}
