export default function MealCard({ meal }) {

  return (

    <div style={styles.card}>

      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        style={styles.image}
      />

      <div style={styles.content}>

        <h3>{meal.strMeal}</h3>

        <p>
          {meal.strCategory}
        </p>

        <a
          href={meal.strYoutube}
          target="_blank"
          style={styles.button}
        >
          View Recipe
        </a>

      </div>

    </div>
  );
}

const styles = {

  card: {
    backgroundColor: 'white',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    transition: '0.3s',
  },

  image: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
  },

  content: {
    padding: '20px',
  },

  button: {
    display: 'inline-block',
    marginTop: '15px',
    padding: '10px 18px',
    borderRadius: '10px',
    backgroundColor: '#ff5e62',
    color: 'white',
    textDecoration: 'none',
  },
};