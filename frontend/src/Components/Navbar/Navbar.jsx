import React, { useContext } from 'react';
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { Link, useLocation } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';


export const Navbar = () => {
    const {getTotalCartItems} = useContext(ShopContext);
        const location = useLocation();
        const currentPath = location.pathname;
        const isActive = (path) => {
        if (path === '/') {
            return currentPath === '/';
        }
        return currentPath.startsWith(path);
    };


    return (
      <div className='navbar'>
          <div className='nav-logo'> 
              <img src={logo} alt=''></img>
                <p>Eleganza</p>
                      </div>
          <ul className='nav-menu'>
              <li><Link style={{ textDecoration: "none", color:"rgb(62, 64, 67)"}} to='/'>Shop</Link>{isActive('/') ? <hr/> : null} </li>
              <li><Link style={{ textDecoration: "none", color:"rgb(62, 64, 67)"}} to='/mens'>Men</Link>{isActive('/mens') ? <hr/> : null}</li>
              <li><Link style={{ textDecoration: "none", color:"rgb(62, 64, 67)"}} to='/womens'>Women</Link>{isActive('/womens') ? <hr/> : null}</li>
              <li><Link style={{ textDecoration: "none", color:"rgb(62, 64, 67)"}} to='/kids'>Kids</Link>{isActive('/kids') ? <hr/> : null}</li> 
          
          </ul>
          <div className="nav-login-cart">
              <Link to='/login'><button>Login</button></Link>
              <Link to='/cart'><img src={cart_icon} alt="Cart Icon" /></Link>
              <div className="nav-cart-count">
                {getTotalCartItems()}
              </div>
          </div>
      </div>
    )
}