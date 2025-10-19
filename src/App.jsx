import { useState, useEffect, use } from "react";
import "./App.css";
import Booktable from "./components/BookTable";
import Header from "./components/Header";
import NewBook from "./components/NewBook";

function App() {
  const [openNewBookDialog, setOpenNewBookDialog] = useState(false);
  const [books, setBooks] = useState([]);
  const [booksLoaded, setBooksLoaded] = useState(false);
  useEffect(() => {
    const storedBooks = JSON.parse(localStorage.getItem("books"));
    if (storedBooks !== null && storedBooks.length > 0) {
      try {
        setBooks(storedBooks);
      } catch (err) {
        console.error(err);
      }
    }
    setBooksLoaded(true);
  }, []);
  useEffect(() => {
    if (booksLoaded) {
      localStorage.setItem("books", JSON.stringify(books));
    }
  }, [books]);
  return (
    <>
      <Header
        setOpenNewBookDialog={setOpenNewBookDialog}
        setBoooks={setBooks}
      />
      <Booktable books={books} setBooks={setBooks} />
      <NewBook
        openNewBookDialog={openNewBookDialog}
        setOpenNewBookDialog={setOpenNewBookDialog}
        setBooks={setBooks}
      />
    </>
  );
}

export default App;
