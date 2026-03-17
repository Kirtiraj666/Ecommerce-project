import React, { useContext, useState } from 'react'
import {Link} from "react-router-dom"
import "./Navbar.css";
import { shopContext } from '../../Context/Context';
const Navbar = () => {
    const[menu, setMenu] = useState("home");
    const {getTotalItems} = useContext(shopContext);
    let cnt = getTotalItems();
  return (
    <nav className="navbar">
        <div className="nav-logo">
            <img src="https://cdn.worldvectorlogo.com/logos/shopify.svg" alt="logo" height="50px"/>
            <p>Shopify</p>
        </div>
        <ul className="nav-menu">
            <li onClick={() => setMenu("home")}><Link to="/">Home</Link> {menu==="home" ? <hr/> : <></>} </li>
            <li onClick={() => setMenu("mens")}><Link to="/mens">Men</Link> {menu==="mens" ? <hr/> : <></>}</li>
            <li onClick={() => setMenu("womens")}><Link to= "/womens">Women</Link> {menu==="womens" ? <hr></hr> : <></>} </li>
            <li onClick={() => setMenu("kids")}> <Link to="/kids">Kids</Link> {menu==="kids" ? <hr></hr> : <></>}</li>
        </ul>
        <section className="nav-login-cart">
            <Link to="/login"><button>Login</button></Link>
            <Link to="/cart"><img src="https://cdn-icons-png.flaticon.com/512/1413/1413908.png" alt="" height="40px"/></Link>
            <div className="nav-cart-count">{cnt}</div>
        </section>
    </nav>
  )
}

export default Navbar