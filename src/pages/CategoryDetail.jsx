import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, CheckCircle, Phone, Mail } from 'lucide-react';
import { categories } from '../data/categories';
import '../styles/category-detail.css';

const CategoryDetail = () => {
  const { id } = useParams();
  const category = categories.find(cat => cat.id === parseInt(id));

  if (!category) {
    return (
      <div className="category-not-found">
        <div className="container">
          <h2>Category Not Found</h2>
          <p>The product category you're looking for doesn't exist.</p>
          <Link to="/products" className="btn btn-primary">Back to Products</Link>
        </div>
      </div>
    );
  }

  // Sample products for each category (you can expand this)
  const sampleProducts = [
    { name: `Premium ${category.title} - Basic`, description: 'Entry-level solution for small institutions' },
    { name: `Professional ${category.title} - Standard`, description: 'Mid-range option for medium institutions' },
    { name: `Advanced ${category.title} - Pro`, description: 'High-end solution for large institutions' },
    { name: `Comprehensive ${category.title} - Enterprise`, description: 'Complete package for research institutions' },
  ];

  return (
    <div className="category-detail-page">
      <section className="category-header" style={{background: 'var(--primary-gradient)'}}>
        <div className="container">
          <Link to="/products" className="back-link">
            <ArrowLeft size={20} />
            Back to Products
          </Link>
          <div className="category-header-content">
            <span className="category-icon-large">{category.icon}</span>
            <h1>{category.title}</h1>
            <p>{category.description}</p>
          </div>
        </div>
      </section>

      <section className="category-products">
        <div className="container">
          <h2 className="section-title">Available Products in this Category</h2>
          <div className="products-grid">
            {sampleProducts.map((product, index) => (
              <div key={index} className="product-card">
                <div className="product-icon">
                  <Package size={32} />
                </div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <ul className="product-features">
                  <li>
                    <CheckCircle size={16} />
                    High quality guaranteed
                  </li>
                  <li>
                    <CheckCircle size={16} />
                    Competitive pricing
                  </li>
                  <li>
                    <CheckCircle size={16} />
                    Professional support
                  </li>
                </ul>
                <div className="product-actions">
                  <button className="btn btn-primary btn-small">Inquire Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="category-items">
        <div className="container">
          <h2 className="section-title">Specific Items We Supply</h2>
          <div className="items-grid">
            {category.items.map((item, index) => (
              <div key={index} className="item-card">
                <span className="item-number">{index + 1}</span>
                <h4>{item}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="category-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Need More Information?</h2>
            <p>Contact our team for detailed specifications, pricing, and availability</p>
            <div className="cta-buttons">
              <a href="tel:+251-XXX-XXXXXX" className="btn btn-outline">
                <Phone size={18} />
                Call Us
              </a>
              <a href="mailto:info@algorithmtrading.com" className="btn btn-primary">
                <Mail size={18} />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoryDetail;