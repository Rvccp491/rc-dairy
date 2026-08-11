import React from "react";

function TopProducts() {
  const products = [
    {
      name: "Milk",
      sales: 450,
    },
    {
      name: "Curd",
      sales: 320,
    },
    {
      name: "Paneer",
      sales: 280,
    },
    {
      name: "Butter",
      sales: 210,
    },
  ];

  return (
    <div className="top-products">
      <h3>Top Products</h3>

      {products.map((product) => (
        <div className="product-row" key={product.name}>
          <span>{product.name}</span>
          <strong>{product.sales} sold</strong>
        </div>
      ))}
    </div>
  );
}

export default TopProducts;