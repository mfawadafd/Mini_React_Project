import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Home from './components/Header/Home/Home.jsx'
import Companies from './components/Header/Home/Companies.jsx'
import Courses from './components/Header/Home/Courses.jsx'
import Register from './components/Header/Home/Register.jsx'
import RegisteriCards from './components/Header/Home/RegisteriCards.jsx'
import Client_Review from './components/Header/Home/Client_Review.jsx'
import Footer from './components/footer/footer.jsx'
import About from './components/About/About.jsx'
import './App.css'

function HomePage() {

  return (
    <>
      <Home />
      <Companies />
      <Courses />
      <Register />
      <RegisteriCards />
      <Client_Review />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App
