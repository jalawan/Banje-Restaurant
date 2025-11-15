import React from 'react'
import { Link ,useNavigate } from 'react-router'
import './Navbar.css'
import { useDispatch ,useSelector} from 'react-redux';
import { clearCredentials } from '../features/slice/authSlice';
import type { RootState } from '../store/store';

const Navbar: React.FC = () => {

    const dispatch =useDispatch();
    const navigate= useNavigate();

    const{isAuthenticated,user} =useSelector((state:RootState)=> state.authSlice);

    const handleLogout=()=>{
        dispatch (clearCredentials());
        navigate ("/login");
    }
    return (
        <>       
         <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                </div>
                <ul
                    tabIndex={-1}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <Link to="/" className="navbar-link">Home</Link>
                    <Link to="/meals" className="navbar-link">Meals</Link>
                    <Link to="/about" className="navbar-link">About</Link>
                    <Link to="/contact" className="navbar-link">Contact Us</Link>
                    
                </ul>
                </div>
                <a className="btn btn-ghost text-xl">Banje Dishes</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                <Link to="/" className="navbar-link">Home</Link>
                <Link to="/meals" className="navbar-link">Meals</Link>
                <Link to="/about" className="navbar-link">About</Link>
                <Link to="/contact" className="navbar-link">Contact Us</Link>
               
                </ul>
            </div>
            <div className="navbar-end" style={{justifyContent:'space-evenly'}}>
                {!isAuthenticated ? (
                    <Link to="/login">
                        <a className="btn bg-green-800 hover:bg-green-900 text-white border-green-800 hover:border-green-900 px-6 py-2 font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                            Login
                        </a>
                    </Link>) : (
                    <div className="dropdown dropdown-end">
                        <button
                                    onClick={handleLogout}
                                    className="flex items-center text-slate-950 hover:text-gray-300"
                                >
                                    {/* <FaSignOutAlt className="text-xl text-green-600 mr-3" /> */}
                                    Logout
                                </button>          
                    </div>
                )
                }
    
                <Link to ="/register"  className="btn">Register</Link>
            </div>
        </div>
        
    
        </>
    )
}

export default Navbar