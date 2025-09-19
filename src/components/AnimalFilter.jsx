 const AnimalFilter = () => {
  const animals = ["Cat", "Dog", "Elephant", "Cow", "Eagle"];
  const filteredAnimals = animals.filter(animal => animal.startsWith("E"));
  
  return (
    <div className="component-section">
      <h2>Exercise 5: Animal Filter</h2>
      <p>Animals starting with "E":</p>
      <ul>
        {filteredAnimals.map((animal, index) => (
          <li key={index}>{animal}</li>
        ))}
      </ul>
    </div>
  );
};
export default AnimalFilter;
