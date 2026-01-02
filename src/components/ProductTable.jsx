import React from 'react';

function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <strong>{product.name}</strong>
              </td>
              <td>
                <span className="product-category">{product.category}</span>
              </td>
              <td>
                <strong>${product.price.toFixed(2)}</strong>
              </td>
              <td>
                <span className={`product-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                  {product.stock}
                </span>
              </td>
              <td>
                {product.description || '-'}
              </td>
              <td>
                <div className="actions">
                  <button 
                    className="btn-edit"
                    onClick={() => onEdit(product)}
                    aria-label={`Edit ${product.name}`}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn-delete"
                    onClick={() => onDelete(product.id)}
                    aria-label={`Delete ${product.name}`}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;