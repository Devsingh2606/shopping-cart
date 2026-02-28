import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearAllItem, removeItem } from "./redux/Slice";
import { useNavigate } from "react-router-dom";

const CartListing = () => {
  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector);

  const [cartItems, setCartItems] = useState(cartSelector);
  const navigate = useNavigate()
  useEffect(() => {
    setCartItems(cartSelector);
  }, [cartSelector]);

  const handlePlaceOreder = () => {
    localStorage.clear();
    dispatch(clearAllItem());
    alert("order placed")
    navigate('/');
  }

  const dispatch = useDispatch();

  const manageQuantity = (id, q) => {
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;

    const cartTempItem = cartItems.map((item) => {
      return item.id == id ? { ...item, quantity } : item;
    });

    cartItems(cartTempItem);
  };
  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>your Cart Item</h2>
        <span>{cartItems.length} items</span>
      </div>
      <div>
        {cartItems.length > 0
          ? cartItems.map((items) => (
              <div key={items.id} className="carts-item">
                <div className="item-info">
                  <img src={items.thumbnail} />
                  <div className="item-details">
                    {items.title}
                    {items.brand}
                  </div>
                  <div className="item-actions">
                    <div style={{ display: "flex" }}>
                      <input
                        type="number"
                        onChange={(e) =>
                          manageQuantity(items.id, e.target.value)
                        }
                        value={items.quantity ? items.quantity : 1}
                        placeholder="enter quantity"
                        style={{ margin: "15px" }}
                      />
                      <div>
                        $
                        {(items.quantity
                          ? items.price * items.quantity
                          : items.price
                        ).toFixed(2)}
                        <button
                          className="cart-remove-btn"
                          onClick={() => dispatch(removeItem(items))}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          : null}

        <div className="cart-footer">
          total: $
          {cartItems
            .reduce(
              (sum, item) =>
                item.quantity
                  ? sum + item.price * item.quantity
                  : sum + item.price,
              0,
            )
            .toFixed(2)}
        </div>
      </div>
      <button className="add-btn" onClick={handlePlaceOreder}> Order Placed</button>
    </div>
  );
};

export default CartListing;
