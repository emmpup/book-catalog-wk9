import { Button } from "./Button";
import { useState, useEffect } from "react";
import "./manageLoans.css";

export default function ManageLoans({ loaned, dismiss, books }) {
    const [loanedBooks, setLoanedBooks] = useState(() => {
        const stored = localStorage.getItem("loanedBooks");
        return stored ? JSON.parse(stored) : [];
    });
    const [borrower, setBorrower] = useState("");
    const [selectedBookId, setSelectedBookId] = useState("");
    const [loanPeriod, setLoanPeriod] = useState(1);

    // Save loanedBooks to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem("loanedBooks", JSON.stringify(loanedBooks));
    }, [loanedBooks]);

    // Sync with parent component's loaned prop
    useEffect(() => {
        if (loaned && loaned.length > 0) {
            setLoanedBooks(loaned);
        }
    }, [loaned]);

    function handleAddLoan(e) {
        e.preventDefault();

        const selectedBook = books.find(
            (book) => String(book.id) === String(selectedBookId)
        );
        if (!selectedBook) {
            alert("Book not found");
            return;
        }

        // Calculate due date
        const today = new Date();
        const dueDate = new Date(today);
        dueDate.setDate(dueDate.getDate() + loanPeriod * 7);
        const dueDateString = dueDate.toLocaleDateString();

        const newLoan = {
            id: Date.now(),
            borrower: borrower,
            title: selectedBook.title,
            bookId: selectedBook.id,
            loanPeriod: loanPeriod,
            dueDate: dueDateString,
        };

        setLoanedBooks([...loanedBooks, newLoan]);
        setBorrower("");
        setSelectedBookId("");
        setLoanPeriod(1);
    }

    return (
        <div className='mangage-loans'>
            <header>
                <h2>Manage Loans</h2>
                <Button delete onClick={dismiss}>
                    Quit
                </Button>
            </header>
            <main>
                {books.length === 0 ? (
                    <p>No books available</p>
                ) : books.every((book) =>
                      loanedBooks.some(
                          (loan) => String(loan.bookId) === String(book.id)
                      )
                  ) ? (
                    <p>There are no available books to borrow</p>
                ) : (
                    <form onSubmit={handleAddLoan}>
                        <label>Borrower</label>
                        <input
                            type='text'
                            placeholder='John Smith'
                            value={borrower}
                            onChange={(e) => setBorrower(e.target.value)}
                        />
                        <label>Book:</label>
                        <select
                            value={selectedBookId}
                            onChange={(e) => setSelectedBookId(e.target.value)}
                            required
                        >
                            <option value=''>Select a book</option>
                            {books
                                .filter(
                                    (book) =>
                                        !loanedBooks.some(
                                            (loan) =>
                                                String(loan.bookId) ===
                                                String(book.id)
                                        )
                                )
                                .map((book) => (
                                    <option key={book.id} value={book.id}>
                                        {book.title}
                                    </option>
                                ))}
                        </select>
                        <label>Loan period: (in weeks)</label>
                        <input
                            type='number'
                            min='1'
                            max='4'
                            value={loanPeriod}
                            onChange={(e) =>
                                setLoanPeriod(parseInt(e.target.value))
                            }
                        />
                        <Button green type='submit'>
                            Add Loan
                        </Button>
                    </form>
                )}
                <div className='loaned-books'>
                    <h3>Currently on loan</h3>
                    {loanedBooks.length === 0 ? (
                        <p>No books are currently on loan.</p>
                    ) : (
                        <div className='loaned-books-list'>
                            {loanedBooks.map((loan) => (
                                <div key={loan.id} className='loaned-book'>
                                    <p>Borrower: {loan.borrower}</p>
                                    <p>Book: {loan.title}</p>
                                    <p>Due Date: {loan.dueDate}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
