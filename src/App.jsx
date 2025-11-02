import { useState, useEffect } from "react";

import Book from "./components/Book.jsx";
// import books from "../data/books.json";
import Dialog from "./components/Dialog.jsx";
import { Button } from "./components/Button.js";
import ManageLoans from "./components/manageLoans.jsx";

function App() {
    const [books, setBooks] = useState(() => {
        const stored = localStorage.getItem("books");
        return stored ? JSON.parse(stored) : [];
    });
    const [selectedBookId, setSelectedBookId] = useState(null);
    const [loanedBooks, setLoanedBooks] = useState([]);
    const [showManageLoans, setShowManageLoans] = useState(false);

    useEffect(() => {
        localStorage.setItem("books", JSON.stringify(books));
    }, [books]);

    // Load loaned books from localStorage
    useEffect(() => {
        const stored = localStorage.getItem("loanedBooks");
        if (stored) {
            setLoanedBooks(JSON.parse(stored));
        }
    }, []);

    // Reload loaned books when returning from manage loans
    useEffect(() => {
        if (!showManageLoans) {
            const stored = localStorage.getItem("loanedBooks");
            if (stored) {
                setLoanedBooks(JSON.parse(stored));
            }
        }
    }, [showManageLoans]);

    function addBook(book) {
        setBooks([...books, book]);
    }

    function deleteBook() {
        const updatedBooks = books.filter((book) => book.id !== selectedBookId);
        setBooks(updatedBooks);
    }

    function updateBook(updatedBook) {
        const updatedBooks = books.map((book) => {
            if (book.id === updatedBook.id)
                return updatedBook; // replace old version of product
            else return book;
        });
        setBooks(updatedBooks);
    }

    function selectBook(id) {
        setSelectedBookId(selectedBookId === id ? null : id);
    }

    function handleNewBook() {
        setSelectedBookId(null);
        const dialog = document.querySelector("#book-dialog");
        if (dialog) dialog.showModal();
    }

    function handleEditBook() {
        const dialog = document.querySelector("#book-dialog");
        if (dialog) dialog.showModal();
    }

    // Filtering logic
    const [filter, setFilter] = useState("");

    const categories = Array.from(
        new Set(books.map((book) => book.publisher).filter(Boolean))
    );

    const displayedBooks =
        filter === ""
            ? books
            : books.filter((book) => book.publisher === filter);

    const selectedBook = books.find((b) => b.id === selectedBookId) || null;

    return (
        <div className='app'>
            <header className='header'>
                <h1>Book Catalog</h1>
            </header>
            <main className='main'>
                {showManageLoans ? (
                    <ManageLoans
                        loaned={loanedBooks}
                        dismiss={() => setShowManageLoans(false)}
                        books={books}
                    />
                ) : (
                    <>
                        <div className='filter'>
                            <span className='filter-label'>Categories: </span>
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className='select'
                            >
                                <option value=''>All</option>
                                {categories.map((publisher, index) => (
                                    <option key={index} value={publisher}>
                                        {publisher}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className='content'>
                            <div className='actions'>
                                <Button
                                    onClick={() => {
                                        setShowManageLoans(true);
                                        setLoanedBooks(
                                            books.filter(
                                                (book) => book.isLoaned
                                            )
                                        );
                                    }}
                                >
                                    Manage Loans
                                </Button>
                                <div className='add' onClick={handleNewBook}>
                                    <h2>New</h2>
                                </div>
                                <dialog id='book-dialog'>
                                    <Dialog
                                        add={addBook}
                                        update={updateBook}
                                        book={selectedBook}
                                    />
                                </dialog>
                                <Button green onClick={handleEditBook}>
                                    Edit
                                </Button>
                                <Button delete onClick={deleteBook}>
                                    Delete
                                </Button>
                            </div>

                            <div className='books'>
                                {displayedBooks.map((book) => (
                                    <Book
                                        key={book.id}
                                        book={book}
                                        isSelected={selectedBookId === book.id}
                                        onSelect={() => selectBook(book.id)}
                                        isLoaned={loanedBooks.some(
                                            (loan) =>
                                                String(loan.bookId) ===
                                                String(book.id)
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </main>
            <footer className='footer'>
                <h4>&copy; Emily Misola, 2025</h4>
            </footer>
        </div>
    );
}

export default App;
