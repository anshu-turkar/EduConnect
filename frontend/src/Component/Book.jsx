import CategoryProducts from './CategoryProducts';

function Book() {
  return (
    <CategoryProducts
      categories={['Books', 'Notes']}
      heading="Our Books"
      subtitle="Find Everything You Need as a Student"
      pageClass="book-page"
      headingClass="book-heading"
      containerClass="book-container"
      cardClass="book-card"
      infoClass="book-info"
      buttonClass="book-btn"
    />
  )
}

export default Book
