import { useEffect, useState } from "react";
import useDebounce from "../../hooks/useDebounce";
import styles from "./Filters.module.css";

export default function Filters({ products, setFilterdProducts }) {
  const [search, setSearch] = useState(localStorage.getItem("search") || "");
  const [min, setMin] = useState(Number(localStorage.getItem("min")) || 0);
  const [max, setMax] = useState(Number(localStorage.getItem("max")) || 1000);
  const [category, setCategory] = useState(localStorage.getItem("category") || "");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    localStorage.setItem("search", search);
    localStorage.setItem("min", min);
    localStorage.setItem("max", max);
    localStorage.setItem("category", category);

    let filtered = products.filter(p =>
      p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    filtered = filtered.filter(p => p.price >= Number(min) && p.price <= Number(max));

    if (category) filtered = filtered.filter(p => p.category === category);

    setFilterdProducts(filtered);
  }, [debouncedSearch, products, min, max, category, setFilterdProducts]);

  return (
    <div className={styles.filterBox}>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div>
        <label>Min Price</label>
        <input
          type="number"
          value={min}
          onChange={e => setMin(e.target.value)}
        />
      </div>
      <div>
        <label>Max Price</label>
        <input
          type="number"
          value={max}
          onChange={e => setMax(e.target.value)}
        />
      </div>
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All</option>
        {Array.from(new Set(products.map(p => p.category))).map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}