import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from "./components/Footer";
import Info from './Info';
import "./App.css";
import Documentation from './Documentaion';
import Example from './components/Example';
import Example2 from './components/Example2';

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
          <Route path='/example' element={<Example />}>Example 1</Route>
          <Route path='/example-2' element={<Example2 />}>Example 2</Route>
        </Routes>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
