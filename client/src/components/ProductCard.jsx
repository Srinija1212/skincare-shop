import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image || "/placeholder.jpg"} alt={product.name} />
      <div className="info">
        <h3>{product.name}</h3>
        <p>{product.description.substring(0, 50)}...</p>
        <p className="price">${product.price}</p>
        <Link to={`/products/${product._id}`} className="btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
