import "./book.css";

function Book({ isSelected, onSelect, book, isLoaned }) {
    function handleClick() {
        onSelect();
    }

    return (
        <div
            className={`container ${isSelected ? "container-selected" : ""} ${
                isLoaned ? "container-loaned" : ""
            }`}
            onClick={handleClick}
        >
            {" "}
            {isLoaned && <div className='loaned'>On Loan</div>}
            <img src={book.url} className='image' />
            <div className='author'>
                <h4>by {book.author}</h4>
            </div>
        </div>
    );
}

export default Book;
