import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '../../styles/category-card.css';

const CategoryCard = ({ category }) => {
  return (
    <div className="category-card">
      <div className="category-icon">{category.icon}</div>
      <h3>{category.title}</h3>
      <p>{category.description}</p>
      <Link to={`/products/${category.id}`} className="category-link">
        View Products <ArrowRight size={16} />
      </Link>
    </div>
  );
};

export default CategoryCard;