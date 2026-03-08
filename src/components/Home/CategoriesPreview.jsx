import React from 'react';
import { Link } from 'react-router-dom';
import CategoryCard from '../Common/CategoryCard';
import { categories } from '../../data/categories';
import '../../styles/categories-preview.css';

const CategoriesPreview = () => {
  // Show only first 8 categories on home page
  const previewCategories = categories.slice(0, 8);

  return (
    <section className="categories-preview">
      <div className="container">
        <h2 className="section-title">Our Product Categories</h2>
        <div className="categories-grid">
          {previewCategories.map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
        <div className="view-all">
          <Link to="/products" className="btn btn-outline">
            View All Categories
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoriesPreview;