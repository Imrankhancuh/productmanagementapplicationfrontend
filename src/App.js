import React, { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';
import ProductTable from './components/ProductTable';
import ProductForm from './components/ProductForm';
import Pagination from './components/Pagination';
import SearchBar from './components/SearchBar';
import ViewToggle from './components/ViewToggle';
import { FaHeart } from 'react-icons/fa';

// Initial sample data
const initialProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 129.99,
    category: 'Electronics',
    stock: 25,
    description: 'Noise-cancelling wireless headphones with premium sound quality'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 299.99,
    category: 'Electronics',
    stock: 15,
    description: 'Advanced smartwatch with health monitoring features'
  },
  {
    id: 3,
    name: 'Organic Cotton T-Shirt',
    price: 29.99,
    category: 'Clothing',
    stock: 50,
    description: '100% organic cotton, comfortable and sustainable'
  },
  {
    id: 4,
    name: 'Coffee Table Book',
    price: 45.50,
    category: 'Books',
    stock: 12,
    description: 'Beautiful photography book for your living room'
  },
  {
    id: 5,
    name: 'Yoga Mat',
    price: 34.99,
    category: 'Sports',
    stock: 30,
    description: 'Non-slip, eco-friendly yoga mat with carrying strap'
  },
  {
    id: 6,
    name: 'Blender',
    price: 89.99,
    category: 'Home & Garden',
    stock: 18,
    description: 'High-speed blender for smoothies and soups'
  },
  {
    id: 7,
    name: 'Board Game',
    price: 39.99,
    category: 'Toys',
    stock: 22,
    description: 'Family board game for 2-6 players'
  },
  {
    id: 8,
    name: 'Skincare Set',
    price: 79.99,
    category: 'Beauty',
    stock: 14,
    description: 'Complete skincare routine set'
  },
  {
    id: 9,
    name: 'Running Shoes',
    price: 119.99,
    category: 'Sports',
    stock: 20,
    description: 'Lightweight running shoes with cushion technology'
  },
  {
    id: 10,
    name: 'Desk Lamp',
    price: 49.99,
    category: 'Home & Garden',
    stock: 35,
    description: 'Adjustable LED desk lamp with multiple brightness levels'
  }
];

// Helper function to get products from localStorage
const getStoredProducts = () => {
  try {
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      return JSON.parse(storedProducts);
    }
  } catch (error) {
    console.error('Error loading products from localStorage:', error);
  }
  return null;
};

// Helper function to save products to localStorage
const saveProductsToStorage = (products) => {
  try {
    localStorage.setItem('products', JSON.stringify(products));
  } catch (error) {
    console.error('Error saving products to localStorage:', error);
  }
};

function App() {
  // Initialize products from localStorage or use initial products
  const [products, setProducts] = useState(() => {
    const storedProducts = getStoredProducts();
    return storedProducts || initialProducts;
  });
  
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [view, setView] = useState('grid');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const productsPerPage = 6;

  // Save products to localStorage whenever they change
  useEffect(() => {
    saveProductsToStorage(products);
    setFilteredProducts(products);
  }, [products]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  // Handle search
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
    setCurrentPage(1);
  }, [searchTerm, products]);

  // Form handlers
  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const updatedProducts = products.filter(product => product.id !== id);
      setProducts(updatedProducts);
    }
  };

  const handleSubmitProduct = (productData) => {
    if (productData.id) {
      // Update existing product
      const updatedProducts = products.map(p => 
        p.id === productData.id ? productData : p
      );
      setProducts(updatedProducts);
    } else {
      // Add new product
      const newProduct = {
        ...productData,
        id: Date.now() // Use timestamp for unique ID
      };
      const updatedProducts = [...products, newProduct];
      setProducts(updatedProducts);
    }
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Optional: Add a reset button to clear all products and restore initial ones
  const handleResetProducts = () => {
    if (window.confirm('Are you sure you want to reset all products? This will restore initial sample products.')) {
      setProducts(initialProducts);
      localStorage.removeItem('products');
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Product Management System</h1>
        <p>Manage your products efficiently with real-time search and pagination</p>
      </header>

      <div className="controls">
        <SearchBar onSearch={handleSearch} />
        <ViewToggle view={view} onViewChange={setView} />
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="add-product-btn" onClick={handleAddProduct}>
            + Add New Product
          </button>
          <button 
            className="reset-btn" 
            onClick={handleResetProducts}
            style={{
              background: '#f8f9fa',
              color: '#6c757d',
              border: '1px solid #dee2e6',
              padding: '12px 20px',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.9rem'
            }}
          >
            Reset Products
          </button>
        </div>
      </div>

      <div className="content">
        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>{searchTerm ? 'Try a different search term' : 'Add your first product to get started'}</p>
          </div>
        ) : (
          <>
            {view === 'grid' ? (
              <div className="products-grid">
                {currentProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onEdit={handleEditProduct}
                    onDelete={handleDeleteProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="products-table">
                <ProductTable
                  products={currentProducts}
                  onEdit={handleEditProduct}
                  onDelete={handleDeleteProduct}
                />
              </div>
            )}
          </>
        )}
      </div>

      {filteredProducts.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            Made <FaHeart className="heart-icon" /> by 
            <span className="author-name"> Imran Khan</span>
          </p>
          <p className="footer-subtext">
               Grey Scientific Labs
          </p>
          <p style={{ fontSize: '0.8rem', opacity: '0.7', marginTop: '10px' }}>
            {/* Products are saved in your browser's local storage */}
          </p>
        </div>
      </footer>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmitProduct}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  );
}

export default App;