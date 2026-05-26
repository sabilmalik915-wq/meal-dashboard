import MealCard from './MealCard';

export default function MealGrid({ meals }) {

  return (

    <div className="grid">

      {meals.map((meal) => (

        <MealCard
          key={meal.idMeal}
          meal={meal}
        />

      ))}

    </div>
  );
}