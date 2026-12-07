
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

      {filteredBooks.length === 0 && <p>No books found.</p>}

      {filteredBooks.map(book => (
        <article key={book.id}>
          <h3>
            <Link to={`/books/${book.id}`}>
              {book.title}
            </Link>
          </h3>

          <p>{book.creator ?? "Unknown author"}</p>
          <p>{book.category ?? "Uncategorized"}</p>
          <p>
            {book.minutes != null
              ? `${book.minutes} minutes`
              : "Duration unavailable"}
          </p>
        </article>
      ))}
    </section>
  );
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

      <p>{book.creator ?? "Unknown author"}</p>
      <p>{book.category ?? "Uncategorized"}</p>

      <p>
        {book.minutes != null
          ? `${book.minutes} minutes`
          : "Duration unavailable"}
      </p>

      <p>{book.description ?? "No description available."}</p>

      <Link to="/plan/new">Add Reading Entry</Link>{" "}
      <Link to="/books">Back to Books</Link>
    </section>
  );
}

function ReadingList({ entries }) {
  return (
    <section>
      <h2>My Reading List</h2>

      {entries.length === 0 && (
        <p>No reading entries yet.</p>
      )}

      {entries.map((entry, index) => (
        <article key={index}>
          <h3>{entry.title}</h3>
          <p>{entry.minutes} planned minutes</p>
        </article>
      ))}

      <Link to="/plan/new">Add Reading Entry</Link>
    </section>
  );
}

function EntryForm({ books, onAdd }) {
  const [bookId, setBookId] = useState("");
  const [minutes, setMinutes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setSuccess("");

    const book = books.find(book => book.id === bookId);

    if (!book) {
      setError("Please select a book.");
      return;
    }

    if (!Number.isInteger(Number(minutes)) || Number(minutes) <= 0) {
      setError("Please enter valid planned minutes.");
      return;
    }

    onAdd({
      bookId: book.id,
      title: book.title,
      minutes: Number(minutes)
    });

    setError("");
    setSuccess("Reading entry added successfully.");
    setBookId("");
    setMinutes("");
  }

  return (
    <section>
      <h2>Add Reading Entry</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="book">Select a book</label>

        <select
          id="book"
          value={bookId}
          onChange={e => setBookId(e.target.value)}
        >
          <option value="">Choose a book</option>

          {books.map(book => (
            <option key={book.id} value={book.id}>
              {book.title}
            </option>
          ))}
        </select>

        <label htmlFor="minutes">Planned minutes</label>

        <input
          id="minutes"
          type="number"
          value={minutes}
          onChange={e => setMinutes(e.target.value)}
        />

        {error && <p role="alert">{error}</p>}
        {success && <p role="status">{success}</p>}

        <button type="submit">Add Entry</button>
      </form>

      <Link to="/plan">View Reading List</Link>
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError("");

    fetch(`${import.meta.env.BASE_URL}data/incomplete.json`)
      .then(response => {
        if (!response.ok) {
          throw new Error("Unable to load books.");
        }
        return response.json();
      })
      .then(data => {
        if (!ignore) {
          setBooks(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!ignore) {
          setError("Unable to load books.");
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [retry]);

  function addEntry(entry) {
    setEntries(previous => [...previous, entry]);
  }

  function showBookPage(page) {
    if (loading) {
      return <p role="status">Loading books...</p>;
    }

    if (error) {
      return (
        <section>
          <p role="alert">{error}</p>

          <button onClick={() => setRetry(previous => previous + 1)}>
            Retry
          </button>
        </section>
      );
    }

    if (books.length === 0) {
      return <p>No books available.</p>;
    }

    return page;
  }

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
          element={showBookPage(<Books books={books} />)}
        />

        <Route
          path="/books/:id"
          element={showBookPage(<BookDetails books={books} />)}
        />

        <Route
          path="/plan"
          element={<ReadingList entries={entries} />}
        />

        <Route
          path="/plan/new"
          element={showBookPage(
            <EntryForm books={books} onAdd={addEntry} />
          )}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}
