import "./styles.css";
import { Routes, Route, NavLink } from "react-router";

function Home() {
  return <h2>Welcome to Reading Planner</h2>;
}

function Books() {
  return <h2>Book Catalog</h2>;
}

function ReadingList() {
  return <h2>My Reading List</h2>;
}

function BookDetails() {
  return <h2>Book Details</h2>;
}

function EntryForm() {
  return <h2>Add Reading Entry</h2>;
}

function NotFound() {
  return <h2>Page Not Found</h2>;
}

export default function App() {
  return (
    <main>
      <h1>Reading Planner</h1>

      <nav>
        <NavLink to="/">Home</NavLink>{" "}
        <NavLink to="/books">Books</NavLink>{" "}
        <NavLink to="/reading-list">Reading List</NavLink>{" "}
        <NavLink to="/plan/new">Add Entry</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/reading-list" element={<ReadingList />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/plan/new" element={<EntryForm />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}
