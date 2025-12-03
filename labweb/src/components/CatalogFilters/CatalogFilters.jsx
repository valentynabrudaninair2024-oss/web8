import './CatalogFilters.css'

export const CatalogFilters = ({
  searchText,
  setSearchText,
  setClickSortButton,
  selectSort,
  setSelectSort
}) => {
  return (
    <section className="filters">
      <label htmlFor="search" className="filters__search-label">Find by title</label>
      <input type="text" className="filters__search-input" id="search" value={searchText} onChange={e => setSearchText(e.target.value)} />

      <p className="filters__sort-title">Sort by price</p>
      <button className="filters__sort-button" onClick={() => setClickSortButton(prev => !prev)}>Sort</button>

      <label htmlFor="types" className="filters__type-sort-label">Choose price range</label>
      <select name="types" onChange={e => setSelectSort(e.target.value)} className="filters__type-sort-select" id="types" value={selectSort}>
        <option value="all">All prices</option>
        <option value="2000">Under 2000$</option>
        <option value="2000-4000">2000$ - 4000$</option>
        <option value="4000">Above 4000$</option>
      </select>
    </section>
  )
}
