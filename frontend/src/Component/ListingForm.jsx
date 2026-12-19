import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { readApiResponse } from '../api';

const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

function ListingForm({ config, user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const [values, setValues] = useState(config.initialValues);
  const [selectedImages, setSelectedImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isEditing) return undefined;

    const controller = new AbortController();
    fetch(`${config.endpoint}/${id}`, {
      credentials: 'include',
      signal: controller.signal
    })
      .then(async (response) => {
        const data = await readApiResponse(response, `Unable to load this ${config.noun}.`);
        if (!response.ok) throw new Error(data.message || `Unable to load this ${config.noun}.`);
        const listing = data[config.responseKey];
        const ownerId = listing.owner?._id || listing.owner;
        if (user?._id && ownerId && String(user._id) !== String(ownerId)) {
          throw new Error(`You can only edit your own ${config.noun} listings.`);
        }
        setValues(config.toFormValues(listing));
        setExistingImages(listing.images || []);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setFormError(error.message);
      })
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, [config, id, isEditing, user]);

  useEffect(() => () => {
    imagePreviews.forEach((url) => URL.revokeObjectURL(url));
  }, [imagePreviews]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
  };

  const handleImages = (event) => {
    const files = Array.from(event.target.files || []);
    setFormError('');

    if (files.length > 6) {
      setFormError('Choose no more than 6 images.');
      event.target.value = '';
      return;
    }

    const invalidFile = files.find((file) => !imageTypes.includes(file.type) || file.size > 5 * 1024 * 1024);
    if (invalidFile) {
      setFormError('Choose JPEG, PNG, WebP, or GIF images smaller than 5 MB each.');
      event.target.value = '';
      return;
    }

    setSelectedImages(files);
    setImagePreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');

    if (!isEditing && selectedImages.length === 0) {
      setFormError('Upload at least one image for your listing.');
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => formData.append(key, value));
    selectedImages.forEach((image) => formData.append('images', image));

    try {
      const response = await fetch(
        isEditing ? `${config.endpoint}/${id}` : config.endpoint,
        {
          method: isEditing ? 'PUT' : 'POST',
          credentials: 'include',
          body: formData
        }
      );
      const data = await readApiResponse(response, `Unable to save this ${config.noun}.`);
      if (!response.ok) throw new Error(data.message || `Unable to save this ${config.noun}.`);
      navigate(config.returnPath);
    } catch (error) {
      setFormError(error.message || `Unable to save this ${config.noun}. Please try again.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <main className="listing-form-page"><p className="products-message">Loading listing...</p></main>;
  }

  return (
    <main className="listing-form-page">
      <header className="listing-form-heading">
        <Link to={config.returnPath}>← Back to explore</Link>
        <h1>{isEditing ? `Edit ${config.noun}` : config.heading}</h1>
        <p>{config.subtitle}</p>
      </header>

      <form className="listing-form-card" onSubmit={handleSubmit}>
        {config.fields.map((field) => (
          <label className="listing-field" key={field.name}>
            <span>{field.label}</span>
            {field.type === 'select' ? (
              <select
                name={field.name}
                value={values[field.name]}
                onChange={handleChange}
                required
              >
                <option value="" disabled>{field.placeholder}</option>
                {field.options.map((option) => (
                  <option value={option} key={option}>{option}</option>
                ))}
              </select>
            ) : field.type === 'textarea' ? (
              <textarea
                name={field.name}
                value={values[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                rows="5"
                maxLength={field.maxLength}
                required
              />
            ) : (
              <input
                type={field.type}
                name={field.name}
                value={values[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                min={field.min}
                max={field.max}
                step={field.step}
                maxLength={field.maxLength}
                pattern={field.pattern}
                required
              />
            )}
          </label>
        ))}

        <label className="listing-field">
          <span>{config.imageLabel}</span>
          <input
            type="file"
            accept={imageTypes.join(',')}
            multiple
            onChange={handleImages}
            required={!isEditing && selectedImages.length === 0}
          />
          <small>
            Upload up to 6 JPEG, PNG, WebP, or GIF images (5 MB each).
            {isEditing && ' Select images to replace the current gallery.'}
          </small>
        </label>

        {(imagePreviews.length > 0 || (selectedImages.length === 0 && existingImages.length > 0)) && (
          <div className="listing-image-previews">
            {(imagePreviews.length > 0 ? imagePreviews : existingImages).map((imageUrl) => (
              <img
                src={imageUrl.startsWith('blob:') ? imageUrl : `http://localhost:3000${imageUrl}`}
                alt="Listing preview"
                key={imageUrl}
              />
            ))}
          </div>
        )}

        {formError && <p className="listing-form-error" role="alert">{formError}</p>}
        <button className="listing-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving listing...' : isEditing ? 'Save changes' : 'Publish listing'}
        </button>
      </form>
    </main>
  );
}

export default ListingForm;
