import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import FloatingMenu from './components/FloatingMenu'; // Import Floating Menu
import Home from './pages/Home';
import Menu from './pages/Menu';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ReviewPage from './pages/ReviewPage'; // ✅ Import Review Page
//import AddMenuCard from './pages/AddMenuCard'; // ✅ Import Add Menu Card Page
import MenuCard from './pages/MenuCard';
function App() {
    return (
        <Router>
            <div>
                <h2><b>Furniture</b></h2>

                {/* Search bar */}
                {/* <Searchbar /> */}

                {/* Navigation Bar */}
                <Navbar /> 

                {/* Routes */}
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/menu" element={<Menu />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                       <Route path="/review/:id" element={<ReviewPage />} /> {/* ✅ Review Page */}
                       <Route path="/menucard" element={<MenuCard />} />
                </Routes>
  
                {/* Floating Menu (Category Navigation) */}
                <FloatingMenu />


            </div>
        </Router>
    );
}

export default App;
