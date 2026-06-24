import { useState } from "react";
import styles from "./Cart.module.css" ; 
 export default function Cart () {
    const [cart , setCart] = useState(
        JSON.parse(localStorage.getItem("cart")) || "[]"
    ) ;

    const removeItem = (id) => {
        const newCart =cart.filter((p) => p.id != id);
        setCart(newCart) ; 
        localStorage.setItem("cart" , JSON.stringify(newCart)) ;
    }

    return (
        <div className={styles.cart}>
            <h2>Cart</h2>
            <div key={item.id} className={styles.item}>
                <img src={item.image} alt={item.title} />
                <p>{item.title}</p>
                <button onClick={() => removeItem(item.id)}>Remove</button>
            </div>
        </div>
    ) ; 
 }