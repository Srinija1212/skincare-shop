import React, { useEffect, useState } from "react";
import axios from "../api/axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");
      const { data } = await axios.get("/orders/myorders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(data);
    };
    fetchOrders();
  }, []);

  return (
    <div>
      <h2>My Orders</h2>
      {orders.map((o) => (
        <div key={o._id} className="cart-item">
          <p>Order #{o._id}</p>
          <p>Total: ${o.totalPrice}</p>
        </div>
      ))}
    </div>
  );
};

export default Orders;
