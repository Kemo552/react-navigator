import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './Home';
import AboutUs from './AboutUs';
import Navbar from './components/Navbar';
import Footer from "./components/Footer";
import Info from './Info';
import Documentation from './Documentaion';
import "./App.css";

function App() {

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <section className="container-fluid bg-light" style={{ minHeight: "30em" }}>
        <Routes>
          <Route path='/' element={<Navigate to="/info" replace />}>Info</Route>
          <Route path='/info' element={<Info />}>Info</Route>
          <Route path='/home' element={<Home />}>Home</Route>
          <Route path='/about-us' element={<AboutUs />}>About Us</Route>
          <Route path='/documentation' element={<Documentation />}>Documentation</Route>
        </Routes>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
