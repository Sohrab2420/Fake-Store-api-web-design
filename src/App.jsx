import { useState } from 'react'
import './App.css'
import Home from"./pages/Home" ;
import Cart from"./components/Cart/Cart" ;
import ProductDetails from"./components/ProductDetails/ProductDetails" ;
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom';

export default function App () {
  return(
    <Router>
      <Routes>

        <Route path='/' element = {<Home/>}/>
        <Route path='/product/:id' element = {<ProductDetails/>}/>
        <Route path='/cart' element = {<Cart/>}/>

      </Routes>
    </Router>
  )
}
