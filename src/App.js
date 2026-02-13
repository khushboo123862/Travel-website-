
import {Routes,Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Header from './components/common/Header/Header';
import Footer from './components/common/Footer/Footer';

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' 
        element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;

