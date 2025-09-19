import React from 'react';
import './App.css';
import ShoppingList from './components/ShoppingList';
import ProductList from './components/ProductList';
import MenuCategories from './components/MenuCategories';
import BookList from './components/BookList';
import AnimalFilter from './components/AnimalFilter';
import StudentGroups from './components/StudentGroups';
import MessageList from './components/MessageList';

const App = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Working with React</h1>
        <p>A demonstration of React list rendering and data transformation</p>
      </header>
      
      <main className="app-main">
        <ShoppingList />
        <ProductList />
        <MenuCategories />
        <BookList />
        <AnimalFilter />
        <StudentGroups />
        <MessageList />
      </main>
      
      <footer className="app-footer">
        <p>eHealth Academy</p>
      </footer>
    </div>
  );
};

export default App;