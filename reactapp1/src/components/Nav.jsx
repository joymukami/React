import logo from '../assets/logo.jpeg'
import './Nav.css' 
import { Link } from 'react-router'

export default function Nav(){
    return(

        <nav className="navBar">
            <img src={logo} alt="logo" className="logo" />

            <ul className="topMenu">
                <Link className to='/'>Home</Link>
               
                <Link className to='/services'>Services</Link>
                <Link className to='/signup'>Signup</Link>
                <Link className to='/login'>Login</Link>
               

            </ul>
        </nav>
    )
}