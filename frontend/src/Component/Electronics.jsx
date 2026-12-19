
import CategoryProducts from './CategoryProducts';

function Electronics() {
  return (
    <CategoryProducts
      categories={['Electronics']}
      heading="Electronics & Gadgets"
      subtitle="Find Affordable Laptops, Mobiles and Gadgets"
      pageClass="electronics-page"
      headingClass="electronics-heading"
      containerClass="electronics-container"
      cardClass="electronics-card"
      infoClass="electronics-info"
      buttonClass="electronics-btn"
    />
  );
}

export default Electronics;

