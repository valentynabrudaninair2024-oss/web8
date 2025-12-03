import './Footer.css'
import footerBottomLogo from '../../images/footer-bottom-lofo.svg'
import footerLogo from '../../images/footer-logo.png'

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <img src={footerLogo} />
          <p className="footer__top-text">Your new finance team</p>
        </div>
        <div className="footer__center">
          <ul className="footer__info-list">
            <li className="footer__info-first-item">What we do</li>
            <li className="footer__info-item">
              <a href="#" className="footer__info-link">Finance Teams</a>
            </li>
            <li className="footer__info-item">
              <a href="#" className="footer__info-link">Tax</a>
            </li>
            <li className="footer__info-item">
              <a href="#" className="footer__info-link">R&D Tax Credits</a>
            </li>
            <li className="footer__info-item">
              <a href="#" className="footer__info-link">A platform for success</a>
            </li>
          </ul>
          <ul className="footer__info-list">
            <li className="footer__info-first-item">Resources</li>
            <li className="footer__info-item">
              <a href="" className="footer__info-link">Case Studies</a>
            </li>
            <li className="footer__info-item">
              <a href="" className="footer__info-link">Blogs</a>
            </li>
            <li className="footer__info-item">
              <a href="" className="footer__info-link">Guides</a>
            </li>
            <li className="footer__info-item">
              <a href="" className="footer__info-link">Podcasts</a>
            </li>
          </ul>
          <ul className="footer__info-list">
            <li className="footer__info-first-item">Company</li>
            <li className="footer__info-item">
              <a href="" className="footer__info-link">About Us</a>
            </li>
            <li className="footer__info-item">
              <a href="" className="footer__info-link">Careers</a>
            </li>
            <li className="footer__info-item">
              <a href="" className="footer__info-link">Contact Us</a>
            </li>
          </ul>
        </div>
        <div className="footer__bottom">
          <div className="footer__bottom-left">
            <p>© Accountancy Cloud 2021</p>
            <p>Privacy Policy & Cookies</p>
            <p>Terms of Service</p>
          </div>
          <img src={footerBottomLogo} alt="Footer Logo" />
        </div>
      </div>
    </footer>
  )
}
