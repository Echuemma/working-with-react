 const ShoppingList = () => {
  const shoppingList = ["Milk", "Bread", "Eggs", "Cheese", "Butter"];
  
  return (
    <div className="component-section">
      <h2>Exercise 1: Shopping List</h2>
      <ul>
        {shoppingList.map((item, index) => (
          <li key={index} className={item === "Eggs" ? "strikethrough" : ""}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ShoppingList;
