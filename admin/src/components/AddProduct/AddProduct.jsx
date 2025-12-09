// admin/src/components/AddProduct/AddProduct.jsx
import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import { productAPI } from '../../utils/api';
import './AddProduct.css';

const AddProduct = () => {
  const [image, setImage] = useState(null);
  const [productDetails, setProductDetails] = useState({
    name: '',
    description: '',
    price: '',
    category: 'women',
    sizes: [],
    bestseller: false
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const sizeOptions = ['S', 'M', 'L', 'XL', 'XXL'];
  const categories = ['men', 'women', 'kids'];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductDetails(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSizeToggle = (size) => {
    setProductDetails(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size) 
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!image) {
      setMessage('Please select an image');
      return;
    }

    if (!productDetails.name || !productDetails.price) {
      setMessage('Please fill in all required fields');
      return;
    }

    setLoading(true);
    
    try {
      const formData = new FormData();
      formData.append('image', image);
      formData.append('name', productDetails.name);
      formData.append('description', productDetails.description);
      formData.append('price', productDetails.price);
      formData.append('category', productDetails.category);
      formData.append('sizes', JSON.stringify(productDetails.sizes));
      formData.append('bestseller', productDetails.bestseller);

      const result = await productAPI.addProduct(formData);
      
      if (result.success) {
        setMessage('Product added successfully!');
        // Reset form
        setImage(null);
        setProductDetails({
          name: '',
          description: '',
          price: '',
          category: 'women',
          sizes: [],
          bestseller: false
        });
      } else {
        setMessage(result.message || 'Failed to add product');
      }
    } catch (error) {
      setMessage('Error adding product: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product">
      <h2>Add New Product</h2>
      
      {message && (
        <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="add-product-form">
        {/* Image Upload */}
        <div className="upload-section">
          <label htmlFor="image">
            <img 
              src={image ? URL.createObjectURL(image) : assets.upload_area} 
              alt="Upload"
              className="upload-image"
            />
          </label>
          <input 
            type="file" 
            id="image"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            hidden
          />
        </div>

        {/* Product Name */}
        <div className="form-group">
          <label>Product Name *</label>
          <input
            type="text"
            name="name"
            value={productDetails.name}
            onChange={handleInputChange}
            placeholder="Enter product name"
            required
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={productDetails.description}
            onChange={handleInputChange}
            placeholder="Enter product description"
            rows="4"
          />
        </div>

        {/* Price */}
        <div className="form-group">
          <label>Price *</label>
          <input
            type="number"
            name="price"
            value={productDetails.price}
            onChange={handleInputChange}
            placeholder="Enter price"
            min="0"
            step="0.01"
            required
          />
        </div>

        {/* Category */}
        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={productDetails.category}
            onChange={handleInputChange}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Sizes */}
        <div className="form-group">
          <label>Sizes</label>
          <div className="sizes-container">
            {sizeOptions.map(size => (
              <div 
                key={size}
                className={`size-option ${productDetails.sizes.includes(size) ? 'selected' : ''}`}
                onClick={() => handleSizeToggle(size)}
              >
                {size}
              </div>
            ))}
          </div>
        </div>

        {/* Bestseller */}
        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="bestseller"
              checked={productDetails.bestseller}
              onChange={handleInputChange}
            />
            Mark as Bestseller
          </label>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="submit-btn"
          disabled={loading}
        >
          {loading ? 'Adding Product...' : 'Add Product'}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;