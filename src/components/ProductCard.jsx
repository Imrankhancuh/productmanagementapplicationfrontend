import React from 'react';

function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="product-card">
      <div className="product-header">
        <div>
          <h3 className="product-name">{product.name}</h3>
          <span className="product-category">{product.category}</span>
        </div>
        <div className="product-price">${product.price.toFixed(2)}</div>
      </div>
      
      <p className="product-description">
        {product.description || 'No description available'}
      </p>
      
      <div className={`product-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
        {product.stock > 0 ? `In Stock: ${product.stock} units` : 'Out of Stock'}
      </div>
      
      <div className="actions">
        <button 
          className="btn-edit" 
          onClick={() => onEdit(product)}
          aria-label={`Edit ${product.name}`}
        >
          Edit Product
        </button>
        <button 
          className="btn-delete" 
          onClick={() => onDelete(product.id)}
          aria-label={`Delete ${product.name}`}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard; 