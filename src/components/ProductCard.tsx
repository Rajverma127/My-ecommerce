import React from "react";

type Props = {
  title: string;
  price: number;
  image: string;
  rating: number;
  category: string;
};

const ProductCard: React.FC<Props> = ({
  title,
  price,
  image,
  rating,
  category,
}) => {
  return (
    <div className="card">
      <img src={image} alt={title} />

      <div className="card-body">
        <p className="category">{category}</p>
        <h3>{title}</h3>

        <p className="rating">⭐ {rating}</p>

        <h2>₹{price}</h2>

        <button className="buy-btn">Buy Now</button>
      </div>
    </div>
  );
};

export default ProductCard;
