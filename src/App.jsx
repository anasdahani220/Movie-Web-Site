import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './css/App.css'
 
import MovieCard from './movicard/moviecard'
import Home from './home/home'
import {BrowserRouter as Router , Routes , Route , Link} from 'react-router-dom'
import Favorites from './Favorites/favorites'
import './css/Navbar.css'
import { MovieProvider } from './context/moviecontext'
function App() {
  return ( 
    <MovieProvider>
     <Router className='main-content'>
      <nav className="navbar">
        <h1 className="navbar-brand">Movie App</h1>
        <ul className="navbar-links">
          <Link className='nav-link' to='/'>Home</Link>
          <Link className='nav-link' to='/favorites'>Favorites</Link>
        </ul>
      </nav>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/favorites' element={<Favorites />} />
      </Routes>
     </Router>
    </MovieProvider>
     
  
    
  );
}

export default App
