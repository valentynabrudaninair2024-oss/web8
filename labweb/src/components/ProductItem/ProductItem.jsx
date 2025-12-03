import { Link } from "react-router-dom"

export const ProductItem = ({ data }) => {
  return (
    <div className="about__box">
      <img src={data.imgSrc} alt="" className="about__box-img" />
      <p className="about__box-title">{data.title}</p>
      <p className="about__box-text">{data.subtitle}</p>
      <p className="about__box-price">{data.price} $</p>
      <Link to={`/catalog/item/${data.id}`} className="about__box-button">View More</Link>
    </div>
  )
}
