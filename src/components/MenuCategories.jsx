 
const MenuCategories = () => {
  const menu = [
    { category: "Fruits", items: ["Apple", "Banana", "Orange"] },
    { category: "Vegetables", items: ["Carrot", "Spinach"] }
  ];
  
  return (
    <div className="component-section">
      <h2>Exercise 3: Menu Categories</h2>
      {menu.map((section, index) => (
        <div key={index}>
          <h3>{section.category}</h3>
          <ul>
            {section.items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
export default MenuCategories;