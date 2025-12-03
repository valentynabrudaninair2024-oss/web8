import { Route, Routes } from "react-router-dom"
import { MainPage } from "./pages/MainPage"
import { CatalogPage } from "./pages/CatalogPage/CatalogPage"
import { CartPage } from "./pages/СartPage"
import { ItemPage } from "./pages/ItemPage/ItemPage"
 
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/catalog/item/:id" element={<ItemPage />}/>
      </Routes>
    </>
  )
}

export default App