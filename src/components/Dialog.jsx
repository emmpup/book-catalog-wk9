import { nanoid } from "nanoid";

export default function Dialog({ book, add, update }) {
    function handleSubmit(e) {
        e.preventDefault();

        const data = new FormData(e.target);

        const payload = {
            title: data.get("title"),
            author: data.get("author"),
            publisher: data.get("publisher"),
            url: data.get("url"),
            id: book?.id || nanoid(),
        };

        // If editing an existing book, call update; otherwise call add
        if (book && typeof update === "function") {
            update(payload);
        } else {
            add(payload);
        }

        e.target.reset();
        e.target.closest("dialog").close();
    }

    return (
        <div className='form-container'>
            <h2>{book ? "Edit Book" : "Add Book"}</h2>
            <form onSubmit={handleSubmit}>
                <div className='form-control'>
                    <label htmlFor='title'>Title</label>
                    <input
                        type='text'
                        name='title'
                        placeholder='book title...'
                        defaultValue={book?.title}
                        required
                    />
                </div>
                <div className='form-control'>
                    <label htmlFor='author'>Author</label>
                    <input
                        type='text'
                        name='author'
                        placeholder='author'
                        defaultValue={book?.author}
                        required
                    />
                </div>
                <div className='form-control'>
                    <label htmlFor='publisher'>Publisher</label>
                    <input
                        type='text'
                        name='publisher'
                        placeholder='publisher'
                        defaultValue={book?.publisher}
                        required
                    />
                </div>
                <div className='form-control'>
                    <label htmlFor='publication'>Publication Year</label>
                    <input
                        type='number'
                        name='publication'
                        defaultValue={book?.publication}
                    />
                </div>
                <div className='form-control'>
                    <label htmlFor='language'>Language</label>
                    <input
                        type='text'
                        name='language'
                        placeholder='language'
                        defaultValue={book?.language}
                    />
                </div>
                <div className='form-control'>
                    <label htmlFor='pages'>Pages</label>
                    <input
                        type='number'
                        name='pages'
                        defaultValue={book?.pages}
                    />
                </div>
                <div className='form-control'>
                    <label htmlFor='url'>URL (book cover)</label>
                    <input
                        type='text'
                        name='url'
                        defaultValue={book?.url}
                        required
                    />
                </div>
                <button className='form-btn'>Save</button>
            </form>
        </div>
    );
}
