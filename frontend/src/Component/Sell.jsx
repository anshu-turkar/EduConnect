import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { readApiResponse } from '../api';

function Sell() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [product, setProduct] = useState({
    name: '',
    category: '',
    price: '',
    condition: '',
    type: 'Sell',
    description: '',
    phone: ''
  });

  useEffect(() => {
    if (!isEditing) return;

    fetch(`http://localhost:3000/api/products/${id}`, { credentials: 'include' })
      .then(async (response) => {
        const data = await readApiResponse(response, 'Unable to load product.');
        if (!response.ok) throw new Error(data.message || 'Unable to load product.');
        setProduct({
          name: data.product.name,
          category: data.product.category,
          price: String(data.product.price),
          condition: data.product.condition,
          type: data.product.type,
          description: data.product.description,
          phone: String(data.product.phone)
        });
        setImagePreview(data.product.imageUrl ? `http://localhost:3000${data.product.imageUrl}` : '');
      })
      .catch((fetchError) => setFormError(fetchError.message));
  }, [id, isEditing]);

  useEffect(() => {
    const previewUrl = imagePreview;
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [imagePreview]);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0] || null;
    setFormError('');

    if (file && !['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      setImageFile(null);
      setImagePreview('');
      setFormError('Choose a JPEG, PNG, WebP, or GIF image.');
      e.target.value = '';
      return;
    }

    if (file && file.size > 5 * 1024 * 1024) {
      setImageFile(null);
      setImagePreview('');
      setFormError('Choose an image smaller than 5 MB.');
      e.target.value = '';
      return;
    }

    setImageFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setIsSubmitting(true);

    const formData = new FormData();
    Object.entries(product).forEach(([key, value]) => formData.append(key, value));
    if (imageFile) formData.append('image', imageFile);

    try {
      const response = await fetch(
        isEditing ? `http://localhost:3000/api/products/${id}` : 'http://localhost:3000/api/products',
        {
        method: isEditing ? 'PUT' : 'POST',
        credentials: 'include',
        body: formData
        }
      );
      const data = await readApiResponse(response, 'Unable to save product.');

      if (!response.ok) {
        throw new Error(data.message || 'Unable to post this product.');
      }

      navigate('/my-products');
    } catch (error) {
      setFormError(
        error.message ||
        (isEditing
          ? 'Unable to update this product. Please try again.'
          : 'Unable to post this product. Please try again.')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (

    <div className="sell-page">

      <div className="sell-heading">
        <h1>{isEditing ? 'Edit your product' : 'Sell, Buy or Exchange'}</h1>
        <p>{isEditing ? 'Update your listing details' : 'Give your unused items a new home!'}</p>
      </div>

      <div className="sell-container">

        <form onSubmit={handleSubmit}>

          <h2>Product Information</h2>

          {/* Product Name */}

          <label>Product Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter product name"
            value={product.name}
            onChange={handleChange}
            required={!isEditing}
          />

          {/* Category */}

          <label>Category</label>

          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Books">Books</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Notes">Study Notes</option>
            <option value="Clothing">Clothing</option>
            <option value="Room Rental">Room Rental</option>
            <option value="Tiffin Service">Tiffin Service</option>
            <option value="Other">Other</option>
          </select>

          {/* Image */}

          <label>Upload Product Image</label>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleImage}
            required
          />

          {imagePreview && (
            <div className="image-preview">
              <img src={imagePreview} alt="Product preview" />
            </div>
          )}

          {/* Price */}

          <label>Price (₹)</label>

          <input
            type="number"
            name="price"
            placeholder="Enter your price"
            value={product.price}
            onChange={handleChange}
            min="0"
            required
          />

          {/* Condition */}

          <label>Product Condition</label>

          <select
            name="condition"
            value={product.condition}
            onChange={handleChange}
            required
          >
            <option value="">Select Condition</option>
            <option value="New">New</option>
            <option value="Like New">Like New</option>
            <option value="Good">Good</option>
            <option value="Used">Used</option>
          </select>

          {/* Sell, Buy or Exchange */}

          <label>Choose Option</label>

          <select
            name="type"
            value={product.type}
            onChange={handleChange}
          >
            <option value="Sell">Sell</option>
            <option value="Buy">Buy</option>
            <option value="Exchange">Exchange</option>
            <option value="Sell or Buy">Sell or Buy</option>
            <option value="Sell or Exchange">Sell or Exchange</option>
            <option value="Buy or Exchange">Buy or Exchange</option>
            <option value="Both">Sell, Buy or Exchange</option>
          </select>

          {/* Description */}

          <label>Product Description</label>

          <textarea
            name="description"
            placeholder="Describe your product..."
            value={product.description}
            onChange={handleChange}
            rows="5"
            required
          />

          {/* Phone */}

          <label>Contact Number</label>

          <input
            type="tel"
            name="phone"
            placeholder="Enter mobile number"
            value={product.phone}
            onChange={handleChange}
            required
          />

          {formError && <p className="sell-error" role="alert">{formError}</p>}

          <button type="submit" className="sell-submit" disabled={isSubmitting}>
            {isSubmitting
              ? (isEditing ? 'Saving...' : 'Posting...')
              : (isEditing ? 'Save Changes' : 'Post Your Product')}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Sell;

