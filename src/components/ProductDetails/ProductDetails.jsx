import { useParams } from "react-router-dom";
import styles from "./ProductDetails.module.css" ;
import { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";

export default function ProductDetails () {
    const {id} = useParams() ;
    const [product , setProduct] = useState(null) ;  
    const [similar , setSimilar] = useState([]) ;
    
    const cart = JSON.parse(localStorage.getItem("cart") || "[]") ;

    const addToCart = () => {
        const newCart = [...cart , product] ;
        localStorage.setItem("cart" , JSON.stringify(newCart)) ;
        alert("Added to cart!") ;
    }

    useEffect(() =>{
        fetch ("/FakeStore.json")
        .then(res => res.json())
        .then((data) => {
            const found = data.find((p) => p.id ===Number(id)) ;
            setProduct(found) ;

            const similars = data.filter((p) => p.category === found.category && p.id !== found.id) ;
            setSimilar(similars) ;
        }).catch((err) => console.error("Error in fetching data" , err)) ;
    } , [id]) ;

    if (!product) return <p>Loading...</p> ;

    return ( 
        <div className={styles.page}>
            <img src={product.image} alt={product.title} />
            <div className={styles.info}>
                <h2>{product.title}</h2>
                <p>{product.description}</p>
                <strong>${product.price}</strong>
                <button onClick={addToCart}>Add To Cart</button>
            </div>

            <h3>Similar Products</h3>
            <div className={styles.similar}>
                {similar.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    )
}