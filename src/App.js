import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from "./components/Footer";
import Info from './Info';
import "./App.css";
import Example from './components/Example';
import Documentation from './Documentaion';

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
          <Route path='/documentation' element={<Documentation />}>Documentation</Route>
          <Route path='/example' element={<Example />}>Example</Route>
        </Routes>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
