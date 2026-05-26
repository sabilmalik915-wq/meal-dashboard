export default function Header() {

  return (

    <header style={styles.header}>

      <h1>Meal Recipe Dashboard</h1>

      <p>
        Discover delicious food recipes from around the world
      </p>

    </header>
  );
}

const styles = {

  header: {
    background: 'linear-gradient(135deg,#ff9966,#ff5e62)',
    color: 'white',
    padding: '60px 20px',
    textAlign: 'center',
    marginBottom: '30px',
  },
};