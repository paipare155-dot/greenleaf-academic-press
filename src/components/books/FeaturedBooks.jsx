import "./FeaturedBooks.css";

const books = [
  {
    title: "Research Methodology",
    author: "Dr. John Smith",
    image: "/images/books/book1.jpg",
  },
  {
    title: "Advanced Engineering",
    author: "Prof. David Wilson",
    image: "/images/books/book2.jpg",
  },
  {
    title: "Modern Education",
    author: "Dr. Sarah Johnson",
    image: "/images/books/book3.jpg",
  },
];

function FeaturedBooks() {
  return (
    <section className="featured-books">
      <div className="container">

        <div className="section-title">
          <h2>Featured Publications</h2>
          <p>Discover some of our latest academic publications.</p>
        </div>

        <div className="book-grid">

          {books.map((book, index) => (

            <div className="book-card" key={index}>

              <img src={book.image} alt={book.title} />

              <h3>{book.title}</h3>

              <p>{book.author}</p>

              <button>View Details</button>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturedBooks;