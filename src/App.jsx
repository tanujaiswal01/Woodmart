import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Splash from './pages/Splash';
import Home from './pages/Home';
import Products from './pages/Products';
import Services from './pages/Services';
import Buyer from './pages/Buyer';
import Seller from './pages/Seller';
import PostRequirement from './pages/PostRequirement';
import Search from './pages/Search';
import Messages from './pages/Messages';
import ProductDetail from './pages/ProductDetail';
import ServiceDetail from './pages/ServiceDetail';
import Calculator from './pages/Calculator';
import Profile from './pages/Profile';

function App() {
  return (
    <AppProvider>
      <div className="phone-stage">
        <div className="phone-frame">
          <div className="app-container">
            <Router>
              <Routes>
                <Route path="/" element={<Splash />} />
                <Route path="/home" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/services" element={<Services />} />
                <Route path="/buyer" element={<Buyer />} />
                <Route path="/seller" element={<Seller />} />
                <Route path="/post-requirement" element={<PostRequirement />} />
                <Route path="/search" element={<Search />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/service/:id" element={<ServiceDetail />} />
                <Route path="/calculator" element={<Calculator />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/home" replace />} />
              </Routes>
            </Router>
          </div>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;
