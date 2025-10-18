import React from 'react'
import {  NavLink } from 'react-router-dom'


const Menu = () => {
  return (
    <div>
        <ul>

            <li> <NavLink to="/" className={({isActive})=>isActive?"active-item":"pending-item"} > Homepage </NavLink> </li>
            <li> <NavLink to="/main"className={({isActive})=>isActive?"active-item":"pending-item"} > Mainpage </NavLink> </li>
             <li> <NavLink to="/product" className={({isActive})=>isActive?"active-item":"pending-item"}> Product page </NavLink> </li>


        </ul>




    </div>
  )
}

export default Menu