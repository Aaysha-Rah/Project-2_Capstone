import "./styles.css";
import { Routes, Route, NavLink, Link, useParams } from "react-router";
import { useState, useEffect } from "react";

function Home() {
  return <h2>Welcome to Reading Planner</h2>;
}

function Books({ books }) {
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h2>Book Catalog</h2>

      <label htmlFor="search">Search books</label>
      <input
        id="search"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredBooks.length === 0 && (
        <p>No matching books.</p>
      )}

      {filteredBooks.map(book => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  );
}

function BookCard({ book }) {
  return (
    <article>
      <h3>
        <Link to={`/books/${book.id}`}>
          {book.title}
        </Link>
      </h3>

      <p>{book.creator}</p>
      <p>{book.category}</p>
      <p>{book.minutes} minutes</p>
    </article>
  );
}

function ReadingList() {
  return <h2>My Reading List</h2>;
}

function BookDetails({ books }) {
  const { id } = useParams();

  const book = books.find(book => book.id === id);

  if (!book) {
    return (
      <section>
        <h2>Book Not Found</h2>
        <Link to="/books">Back to Books</Link>
      </section>
    );
  }

  return (
    <section>
      <h2>{book.title}</h2>
      <p>{book.creator}</p>
      <p>{book.category}</p>
      <p>{book.minutes} minutes</p>
      <p>{book.description}</p>

      <Link to="/plan/new">Add Reading Entry</Link>
      {" "}
      <Link to="/books">Back to Books</Link>
    </section>
  );
}

function EntryForm() {
  const [bookId, setBookId] = useState("");
  const [minutes, setMinutes] = useState("");

  return (
    <section>
      <h2>Add Reading Entry</h2>

      <form>
        <label htmlFor="book">Select a book</label>
        <select
          id="book"
          value={bookId}
          onChange={e => setBookId(e.target.value)}
        >
          <option value="">Choose a book</option>
        </select>

        <label htmlFor="minutes">Planned minutes</label>
        <input
          id="minutes"
          type="number"
          value={minutes}
          onChange={e => setMinutes(e.target.value)}
        />

        <button type="submit">Add Entry</button>
      </form>
    </section>
  );
}

function NotFound() {
  return (
    <section>
      <h2>Page Not Found</h2>
      <Link to="/books">Back to Books</Link>
    </section>
  );
}

export default function App() {
  const [books, setBooks] = useState([]);
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/books.json`)
      .then(response => response.json())
      .then(data => setBooks(data));
  }, []);

  return (
    <main>
      <h1>Reading Planner</h1>

      <nav>
        <NavLink to="/">Home</NavLink>{" "}
        <NavLink to="/books">Books</NavLink>{" "}
        <NavLink to="/plan">Reading List</NavLink>{" "}
        <NavLink to="/plan/new">Add Entry</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/books"
          element={<Books books={books} />}
        />

        <Route
          path="/books/:id"
          element={<BookDetails books={books} />}
        />

        <Route
          path="/plan"
          element={<ReadingList />}
        />

        <Route
          path="/plan/new"
          element={<EntryForm />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}