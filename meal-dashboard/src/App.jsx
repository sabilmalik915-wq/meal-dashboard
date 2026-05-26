import { useEffect, useState } from 'react';

import axios from 'axios';

import './App.css';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import MealGrid from './components/MealGrid';
import LoadingSpinner from './components/LoadingSpinner';

function App() {

  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // GET Meals
  const fetchMeals = async () => {

    setLoading(true);

    try {

      const response = await axios.get(
        'https://www.themealdb.com/api/json/v1/1/search.php?s='
      );

      setMeals(response.data.meals);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  };

  // GET Categories
  const fetchCategories = async () => {

    try {

      const response = await axios.get(
        'https://www.themealdb.com/api/json/v1/1/categories.php'
      );

      setCategories(response.data.categories);

    } catch (error) {

      console.error(error);

    }
  };

  useEffect(() => {

    fetchMeals();

    fetchCategories();

  }, []);

  // Filter Search + Category
  const filteredMeals = meals.filter((meal) => {

    const matchSearch = meal.strMeal
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchCategory = selectedCategory
      ? meal.strCategory === selectedCategory
      : true;

    return matchSearch && matchCategory;
  });

  return (

    <div className="app">

      <Header />

      <div className="container">

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {

          loading
            ? <LoadingSpinner />
            : <MealGrid meals={filteredMeals} />

        }

      </div>

    </div>
  );
}

export default App;