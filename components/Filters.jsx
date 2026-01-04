export default function Filters({
  products,
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort
}) {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="filters">
      <input
        placeholder="Search product"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {categories.map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="">Sort by price</option>
        <option value="low-high">Low → High</option>
        <option value="high-low">High → Low</option>
      </select>

      <button onClick={() => {
        setSearch("");
        setCategory("");
        setSort("");
      }}>
        Clear Filters
      </button>
    </div>
  );
}