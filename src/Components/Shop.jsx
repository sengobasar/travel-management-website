import React from 'react';
import './Shop.scss';

const products = [
  {
    id: 1,
    name: 'Travel Backpack',
    price: 99.99,
    image: 'https://cdn.thewirecutter.com/wp-content/media/2023/11/travelbackpacks-2048px-03631-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp',
    category: 'Accessories'
  },
  {
    id: 2,
    name: 'Sunscreen SPF 50',
    price: 14.99,
    image: 'https://www.drsheths.com/cdn/shop/files/Shoot_d3797839-adc5-461c-b68a-02506f73c9f7.jpg?v=1745474644&width=1100',
    category: 'Essentials'
  },
  {
    id: 3,
    name: 'Travel Guide Book',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
    category: 'Books'
  },
  {
    id: 4,
    name: 'Portable Charger',
    price: 29.99,
    image: 'https://makpowerindia.com/cdn/shop/files/slohk7hxowdsfjgdgbrp.webp?v=1741173178',
    category: 'Electronics'
  },
  {
    id: 5,
    name: 'Water Bottle',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
    category: 'Essentials'
  },
  {
    id: 6,
    name: 'Travel Pillow',
    price: 24.99,
    image: 'https://hyppy.in/cdn/shop/files/2_f8c4c0e5-4b13-4f14-8672-546f65710f9e.jpg?v=1712404452',
    category: 'Accessories'
  }
];

const Shop = () => {
  return (
    <section className="shop">
      <div className="shop-container">
        <h2>Travel Shop</h2>
        <p>Everything you need for your next adventure</p>

        <div className="shop-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-category">{product.category}</p>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <button className="add-to-cart">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Shop;
