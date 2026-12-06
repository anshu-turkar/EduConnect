import { useState } from 'react';

function ProductImage({ imageUrl, alt, className = '' }) {
  const [failedImageUrl, setFailedImageUrl] = useState('');

  if (!imageUrl || failedImageUrl === imageUrl) {
    return (
      <div
        className={`product-image-placeholder ${className}`}
        role="img"
        aria-label={`${alt}: image unavailable`}
      >
        Image unavailable
      </div>
    );
  }

  return (
    <img
      className={className}
      src={`http://localhost:3000${imageUrl}`}
      alt={alt}
      onError={() => setFailedImageUrl(imageUrl)}
    />
  );
}

export default ProductImage;
