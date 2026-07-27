import "./FeaturedBooks.css";

const books = [
  {
    image: "/images/books/book1.jpg",
    title: "Environmental Sustainability",
    author: "Dr. A. Sharma",
    isbn: "978-93-XXXXXXX-X",
  },
  {
    image: "/images/books/book2.jpg",
    title: "Advances in Plant Science Research",
    author: "Dr. R. Verma",
    isbn: "978-93-XXXXXXX-X",
  },
  {
    image: "/images/books/book3.jpg",
    title: "Recent Trends in Biotechnology",
    author: "Dr. P. Deshmukh",
    isbn: "978-93-XXXXXXX-X",
  },
  {
    image: "/images/books/book4.jpg",
    title: "Data Science and Applications",
    author: "Dr. S. Kulkarni",
    isbn: "978-93-XXXXXXX-X",
  },
  {
    image: "/images/books/book5.jpg",
    title: "Essentials of Physics",
    author: "Dr. M. Joshi",
    isbn: "978-93-XXXXXXX-X",
  },
];

function FeaturedBooks() {
  return (
    <section className="featured-books">
      <div className="container">

        <div className="section-title">
          <div className="line"></div>
          <h2>Featured Books (Latest Publications)</h2>
          <div className="line"></div>
        </div>

        <div className="books-grid">
          {books.map((book, index) => (
            <div className="book-card" key={index}>
              <img src={book.image} alt={book.title} />

              <h4>{book.title}</h4>

              <p>{book.author}</p>

              <span>ISBN: {book.isbn}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedBooks;