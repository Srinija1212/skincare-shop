import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="hero">
      <h1>Glow Naturally ✨</h1>
      <p>Your trusted skincare essentials at one place</p>
      <Link to="/products" className="btn">
        Shop Now
      </Link>
    </section>
  );
};

export default Home;
