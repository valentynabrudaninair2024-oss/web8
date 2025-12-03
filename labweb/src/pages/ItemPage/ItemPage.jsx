import { useParams } from "react-router-dom"
import { items } from "../../data"
import { Header } from "../../components/Header/Header"
import { Footer } from "../../components/Footer/Footer"
import './ItemPage.css'

export const ItemPage = () => {
  const { id } = useParams()
  const item = items.find(el => {
    return el.id === Number(id)
  })

  if (!item) return <p className="not_found">Item not found</p>

  return (
    <>
      <Header />
      <section className="item">
        <div className="container">
          <div className="item__inner">
            <h1 className="item__title">{item.title}</h1>
            <p className="item__subtitle">{item.subtitle}</p>
            <p className="item__price">{item.price} $</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
