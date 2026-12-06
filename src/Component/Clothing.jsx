
import CategoryProducts from './CategoryProducts';

function Clothing() {
  return (
    <CategoryProducts
      categories={['Clothing']}
      heading="Clothing & Fashion"
      subtitle="Discover Stylish and Affordable Fashion for Students"
      pageClass="clothing-page"
      headingClass="clothing-heading"
      containerClass="clothing-container"
      cardClass="clothing-card"
      infoClass="clothing-info"
      buttonClass="clothing-btn"
    />
  );
}

export default Clothing;
