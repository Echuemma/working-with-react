 const BookList = () => {
  const books = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];
  
  return (
    <div className="component-section">
      <h2>Exercise 4: Book List</h2>
      <ol>
        {books.map((book, index) => (
          <li key={index}>{book}</li>
        ))}
      </ol>
    </div>
  );
};
export default BookList;
