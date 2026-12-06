
import { useEffect, useState } from 'react'
import Nav from './Component/Nav'
import Main from './Component/Main'
import Footer from './Component/Footer'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Component/Home'
import About from './Component/About'
import Products from './Component/Products'
import CATEGORIES from './Component/CATEGORIES'
import Contact from './Component/Contact'
import Login from './Component/Login'
import Book from './Component/Book'
import Room from './Component/Room'
import Tiffin from './Component/Tiffin'
import Furniture from './Component/Furniture'
import Electronics from './Component/Electronics'
import Clothing from './Component/Clothing'
import BookDetails from './Component/BookDetails'
import Signup from './Component/Signup'
import Sell from './Component/Sell'
import Profile from './Component/Profile'

function App() {
  const [user, setUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/api/user/me', {
      method: 'GET',
      credentials: 'include'
    })
      .then(async (response) => {
        if (!response.ok) {
          setUser(null);
          return;
        }

        const data = await response.json();
        setUser(data.isLoggedIn ? data.user : null);
      })
      .catch((error) => {
        console.error('Unable to check login status:', error);
        setUser(null);
      })
      .finally(() => setIsCheckingAuth(false));
  }, []);

  return (
    <div>
      <Nav
        user={user}
        isCheckingAuth={isCheckingAuth}
        onLogout={() => setUser(null)}
      />

      <Routes>
        <Route path="/" element={<><Main /><Home /></>} />
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login onLogin={setUser} />}
        />
        <Route
          path="/signup"
          element={user ? <Navigate to="/" replace /> : <Signup />}
        />

        {user ? (
          <>
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/categories" element={<CATEGORIES />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book" element={<Book />} />
            <Route path="/room" element={<Room />} />
            <Route path="/tiffin" element={<Tiffin />} />
            <Route path="/clothing" element={<Clothing />} />
            <Route path="/furniture" element={<Furniture />} />
            <Route path="/electronics" element={<Electronics />} />
            <Route path="/bookdetails" element={<BookDetails />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/profile" element={<Profile user={user} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : (
          <Route path="*" element={<Navigate to="/" replace />} />
        )}
      </Routes>

      <Footer />
    </div>
  )
}

export default App

