import React from "react";
import AddToCart from "./AddToCart";
import Product from "./Product";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <div className="header">
        <div className="logo">MyShop</div>
        <nav className="nav">
       <NavLink to='/'> Home </NavLink>
          <Product />
        </nav>
      </div>
    </div>
  );
};

export default Header;
