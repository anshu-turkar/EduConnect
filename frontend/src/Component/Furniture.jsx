
import CategoryProducts from './CategoryProducts';

function Furniture() {
  return (
    <CategoryProducts
      categories={['Furniture']}
      heading="Furniture Collection"
      subtitle="Find Affordable Furniture for Your Student Room"
      pageClass="furniture-page"
      headingClass="furniture-heading"
      containerClass="furniture-container"
      cardClass="furniture-card"
      infoClass="furniture-info"
      buttonClass="furniture-btn"
    />
  );
}

export default Furniture;

