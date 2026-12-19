import React from 'react';
import { Link } from 'react-router-dom';

function CATEGORIES() {

  const categories = [
    {
      icon: "📚",
      name: "Books",
      desc: "Buy and Sell Second Hand Books",
         path: "/book",
    },
    {
      icon: "💻",
      name: "Electronics",
      desc: "Laptops, Mobiles and Gadgets",
         path: "/electronics",


    },
    {
      icon: "🪑",
      name: "Furniture",
      desc: "Furniture for Student Rooms",
         path: "/furniture",

    },
    {
      icon: "🏠",
      name: "Room Rental",
      desc: "Find Affordable Rooms",
         path: "/room",

    },
    {
      icon: "🍱",
      name: "Tiffin Service",
      desc: "Healthy and Affordable Food",
         path: "/tiffin",

    },
    {
      icon: "👕",
      name: "Clothing",
      desc: "Buy and Sell Clothes",
         path: "/clothing",

    }
  ];

  return (
    <div className="categories-container">

      <div className="categories-heading">
        <h1>Explore Categories</h1>
        <p>Everything Students Need in One Place</p>
      </div>

      <div className="categories-grid">

        {categories.map((item, index) => (
          <div className="category-card" key={index}>

            <div className="category-icon">
              {item.icon}
            </div>

            <h2>{item.name}</h2>

            <p>{item.desc}</p>

      
            <Link to={item.path} className="explore-btn">
              Explore Now →
            </Link>
          </div>
        ))}

      </div>

    </div>
  );
}

export default CATEGORIES;
