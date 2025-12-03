import './ViewMoreBtn.css'

export const ViewMoreBtn = ({ clickFunc, children }) => {
  return (
    <button className="about__button" onClick={clickFunc}>{children}</button>
  )
}