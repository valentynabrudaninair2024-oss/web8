import './About.css'
import { items } from '../../data'
import { ProductItem } from '../ProductItem/ProductItem'
import { ViewMoreBtn } from '../ViewMoreBtn/ViewMoreBtn'
import { useState } from 'react'

const renderItems = (array, boxCount) => {
  return array.slice(0, boxCount).map((el, index) => {
    return <ProductItem data={el} key={index} />
  })
}

export const About = () => {
  const [ showMore, setShowMore ] = useState(false)

  return (
    <section className="about">
      <div className="container">
        <div className="about__inner">
          <h3 className="about__title">Why Switch?</h3>
          <div className={showMore ? "about__items-box open" : "about__items-box"}>
            {showMore ? renderItems(items, 9) : renderItems(items, 3)}
          </div>
          <ViewMoreBtn clickFunc={() => setShowMore(prev => !prev)}>{showMore ? "View Less" : "View More"}</ViewMoreBtn>
        </div>
      </div>
    </section>
  )
}
