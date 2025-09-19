 
const ProductList = () => {
  const products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Headphones", price: 200 },
    { id: 3, name: "Mouse", price: 50 }
  ];
  
  return (
    <div className="component-section">
      <h2>Exercise 2: Product List</h2>
      <ul>
        {products.map(product => (
          <li key={product.id} className={product.price > 500 ? "expensive" : ""}>
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;