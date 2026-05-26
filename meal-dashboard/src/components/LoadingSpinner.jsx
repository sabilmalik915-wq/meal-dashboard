export default function LoadingSpinner() {

  return (

    <div style={styles.container}>

      <div style={styles.spinner}></div>

      <h2>Loading Meals...</h2>

    </div>
  );
}

const styles = {

  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '60px',
  },

  spinner: {
    width: '60px',
    height: '60px',
    border: '6px solid #ddd',
    borderTop: '6px solid #ff5e62',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: '20px',
  },
};