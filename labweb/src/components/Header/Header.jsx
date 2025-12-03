import './Header.css'
import { Link } from 'react-router-dom'
import headerLogo from '../../images/header-logo.svg'

export const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header__inner">
          <Link to='/' className="header__logo-link">
            <img src={headerLogo} alt="Header logo" className="header__logo" />
          </Link>
          <div className="header__right">
            <ul className="header__navigation-list">
              <li className="header__nav-list-item">
                <Link to='/' className="header__nav-item-link">Home</Link>
              </li>
              <li className="header__nav-list-item">
                <Link to='/catalog' className="header__nav-item-link">Catalog</Link>
              </li>
              <li className="header__nav-list-item">
                <Link to='/cart' className="header__nav-item-link">Cart</Link>
              </li>
            </ul>
            <div className="header__menu">
              <button className="header__menu-login">Login</button>
              <button className="header__menu-support">Talk to an Expert</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
