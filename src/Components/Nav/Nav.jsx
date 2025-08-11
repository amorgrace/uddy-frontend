import React from 'react'
import './Nav.css'

const Nav = () => {
  return (
    <>
    <div className='nav-container'>
            <div className='nav-items'>
            <a href="">Home</a>
            <a href="">Collection</a>
            <a href="">Shop</a>
            <a href="">About Us</a>
        </div>

        <div className='logo-container'>
            <h1>BlissByUddy</h1>
        </div>

        <div className="cart-user">
            <a href="">
                <img width="18" height="18" src="https://img.icons8.com/ios/50/shopping-bag--v1.png" alt="shopping-bag--v1"/>
            </a>
            <a href="">
                <img width="18" height="18" src="https://img.icons8.com/parakeet-line/48/user.png" alt="user"/>
            </a>
        </div>

    </div>
    </>
  )
}

export default Nav
