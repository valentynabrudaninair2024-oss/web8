import { CatalogFilters } from "../../components/CatalogFilters/CatalogFilters"
import { Footer } from "../../components/Footer/Footer"
import { Header } from "../../components/Header/Header"
import { ProductItem } from "../../components/ProductItem/ProductItem"
import { items } from "../../data"
import './CatalogPage.css'
import { useState } from "react"

export const CatalogPage = () => {
  const [searchText, setSearchText] = useState('')
  const [clickSortButton, setClickSortButton] = useState(false)
  const [selectSort, setSelectSort] = useState('all')

  let filteredItems = items
    .filter(item =>
      item.title.toLowerCase().includes(searchText.toLowerCase())
    );

  filteredItems = filteredItems.filter(item => {
    switch (selectSort) {
      case '2000': return item.price < 2000;
      case '2000-4000': return item.price >= 2000 && item.price <= 4000;
      case '4000': return item.price > 4000;
      default: return true;
    }
  });

  if (clickSortButton) {
    filteredItems.sort((a, b) => a.price - b.price);
  } else {
    filteredItems.sort((a, b) => b.price - a.price);
  }

  return (
    <>
      <Header />
      <CatalogFilters
        searchText={searchText}
        setSearchText={setSearchText}
        setClickSortButton={setClickSortButton}
        selectSort={selectSort}
        setSelectSort={setSelectSort}
      />
      <section className="catalog__items-box">
        {filteredItems.map((el, index) => {
          return <ProductItem data={el} key={index} />
        })}
      </section>
      <Footer />
    </>
  )
}
