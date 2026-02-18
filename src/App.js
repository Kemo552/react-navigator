import './App.css';
import { Link, Route, Routes } from 'react-router-dom';
import Home from './Home';
import AboutUs from './AboutUs';

function App() {
  return (
    <div className="App">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about-us">About Us</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>}>Home</Route>
        <Route path="/about-us" element={<AboutUs/>}>AboutUs</Route>
      </Routes>
    </div>
  );
}

export default App;
