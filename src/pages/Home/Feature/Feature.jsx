import React from 'react';
import './Feature.css';
import CATIMG from '/CATIMG.jpg';
import CATIMG2 from '/CATIMG2.jpg';
import CATIMG3 from '/CATIMG3.jpg';
import CATIMG4 from '/CATIMG4.jpg';


const products = [
  { id: 1, name: 'Elegant Handbag', price: '14,000', image: 'https://images.pexels.com/photos/2090785/pexels-photo-2090785.jpeg', category: 'Bags' },
  { id: 2, name: 'Men’s Sneakers', price: '21,000', image: 'https://images.pexels.com/photos/904350/pexels-photo-904350.jpeg', category: 'Footwears' },
  { id: 3, name: 'Ladies Gown', price: '18,500', image: 'https://images.pexels.com/photos/19090/pexels-photo.jpg', category: 'Cloths' },
  { id: 4, name: 'Wrist Watch', price: '8,000', image: 'https://images.pexels.com/photos/3782789/pexels-photo-3782789.jpeg', category: 'Accessories' },
  { id: 5, name: 'Classic Backpack', price: '11,200', image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Bags' },
  { id: 6, name: 'Formal Shoes', price: '22,000', image: 'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'Footwears' },
  { id: 7, name: 'Casual Shirt', price: '9,500', image: 'https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg', category: 'Cloths' },
  { id: 8, name: 'Leather Belt', price: '4,000', image: 'https://images.pexels.com/photos/2633986/pexels-photo-2633986.jpeg', category: 'Accessories' },
  { id: 9, name: 'Fashion Cap', price: '3,200', image: 'https://www.bagswarehouse.ng/backoffice/productpics/6895e1588b908_d8c2064b-2d2f-44f6-bd57-3f700dfa7ca0.jpg', category: 'Accessories' },
  { id: 10, name: 'Denim Jeans', price: '13,000', image: 'https://www.bagswarehouse.ng/backoffice/productpics/688b81b94ef7b_WhatsApp%20Image%202025-07-31%20at%2015.41.36_1892e4d7.jpg', category: 'Cloths' },
  { id: 11, name: 'Shoulder Bag', price: '10,500', image: 'https://www.bagswarehouse.ng/backoffice/productpics/6898782ae9890_PhotoGrid_Site_1754822178434.jpg', category: 'Bags' },
  { id: 12, name: 'Smart Glasses', price: '7,800', image: 'https://www.bagswarehouse.ng/backoffice/productpics/6895e0d922278_cb81aedb-045b-40cd-9fdf-85b777fb36d8.jpg', category: 'Accessories' },
];

const categories = [
  { name: 'Bags', image: CATIMG2, description: 'Stylish and functional bags for every occasion.' },
  { name: 'Cloths', image: CATIMG3, description: 'Trendy clothing to elevate your wardrobe.' },
  { name: 'Footwears', image: CATIMG, description: 'Comfortable and fashionable footwear.' },
  { name: 'Accessories', image: CATIMG4, description: 'Perfect add-ons to complete your look.' },
];


const Feature = () => {
  return (
    <div className="feature-container">
      <section className="products-section">
        <h1>💥 Featured Products 💥</h1>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <h2>{product.category}</h2>
                <h3>{product.name}</h3>
                {/* draw a line here */}
              <div className="price-cart">
                <p>₦{product.price}</p>
                <div>
                  <i className="fas fa-cart-plus"></i>
                  <i className="fas fa-heart" style={{ marginLeft: '0.8rem' }}></i>
                </div>
              </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="categories-section">
        <h1>Shop by Category</h1>
        <div className="category-grid">
          {categories.map((category) => (
            <div key={category.name} className="category-card">
              <img src={category.image} alt={category.name} />
              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Feature;
