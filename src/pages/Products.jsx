import React from 'react';
import CategoryCard from '../components/Common/CategoryCard';
import { categories } from '../data/categories';
import '../styles/products.css';

const Products = () => {
  return (
    <div className="products-page">
      <section className="page-header">
        <div className="container">
          <h1>Our Products</h1>
          <p>Comprehensive Range of Quality Products</p>
        </div>
      </section>

      <section className="products-grid-section">
        <div className="container">
          <div className="products-grid">
            {categories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;