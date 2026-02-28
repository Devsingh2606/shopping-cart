import React from 'react'
import Header from './Header'
import AddToCart from './AddToCart'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CartListing from './CartListing'


const App = () => {


  return (
    <BrowserRouter>
    <>
      <Header/>

      <Routes>
        <Route path='/' element={ <AddToCart/>}/>
        <Route path='/cart' element={<CartListing/>}/>
     
      </Routes>
    </>
    </BrowserRouter>
  )
}

export default App


