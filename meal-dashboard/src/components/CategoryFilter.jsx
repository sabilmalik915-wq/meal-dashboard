export default function CategoryFilter({

  categories,
  selectedCategory,
  setSelectedCategory,

}) {

  return (

    <select
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
      style={styles.select}
    >

      <option value="">
        All Categories
      </option>

      {categories.map((category) => (

        <option
          key={category.strCategory}
          value={category.strCategory}
        >

          {category.strCategory}

        </option>

      ))}

    </select>
  );
}

const styles = {

  select: {
    width: '100%',
    padding: '15px',
    borderRadius: '12px',
    border: '1px solid #ddd',
    marginBottom: '30px',
    fontSize: '16px',
  },
};