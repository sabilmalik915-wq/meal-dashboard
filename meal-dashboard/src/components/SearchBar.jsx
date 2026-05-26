export default function SearchBar({

  searchTerm,
  setSearchTerm,

}) {

  return (

    <input
      type="text"
      placeholder="Search meals..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={styles.input}
    />
  );
}

const styles = {

  input: {
    width: '100%',
    padding: '15px',
    borderRadius: '12px',
    border: '1px solid #ddd',
    marginBottom: '25px',
    fontSize: '16px',
  },
};