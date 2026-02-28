import React from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";


const Product = () => {
  const cartSelector = useSelector((state) => state.cart.items);
  
  return (
    <div>
     <NavLink to='/cart'>
        Cart <span className="cart-count">{cartSelector.length ? cartSelector.length : 0}</span>
    </NavLink>
    </div>
  );
};

export default Product;
