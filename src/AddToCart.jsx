import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./redux/Slice";
import { fetchProducts } from "./redux/ProductSlice";

const AddToCart = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const productSelector = useSelector((state) => state.products.items);
  const cartSelector = useSelector((state) => state.cart.items);
    
  return (
    <div className="grid">
      {productSelector.length &&
        productSelector.map((items) => (
          <div key={items.id} className="card">
            <img src={items.thumbnail} />
            <div className="content">
              <div className="tittle">{items.title}</div>
              <div className="brand">{items.brand}</div>
              <div className="category">{items.category}</div>
              <div className="stock">{items.stock}</div>
              <div className="rating">{items.rating}</div>
              <div className="price">${items.price}</div>
              
              {
                cartSelector.find(cartItem => cartItem.id === items.id) ?

                 <button className="remove-btn" onClick={() => dispatch(removeItem(items))}>Remove from Cart</button>
                 :
                 <button className="add-btn" onClick={() => dispatch(addItem(items))}>Add To Cart</button>
              }

              
            </div>
          </div>
        ))}
    </div>
  );
};

export default AddToCart;
