import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Categories from "./components/Categories";
import NewArrivals from "./components/NewArrivals";
import OfferBanner from "./components/OfferBanner";
import BestSellers from "./components/BestSellers";

import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import AllProducts from "./pages/AllProducts";
import CategoryPage from "./pages/CategoryPage";
import BrandPage from "./pages/BrandPage";
import ProductDetail from "./pages/ProductDetail";
import BuyNow from "./pages/BuyNow";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProfilePage from "./pages/ProfilePage";
import OrdersPage from "./pages/OrdersPage";
import ProtectedRoute from "./components/ProtectedRoute";
import OffersPage from "./pages/OffersPage";
import BrandsSection from "./components/BrandsSection";
import ShopByCategory from "./components/ShopByCategory";

function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <NewArrivals />
      <OfferBanner />
      <BestSellers />
      <BrandsSection />
      <ShopByCategory />

    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="bg-luxury text-white min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<AllProducts />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/category/:name" element={<CategoryPage />} />
            <Route path="/brand/:name" element={<BrandPage />} />
            <Route path="/buy/:id" element={<BuyNow />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
            <Route path="/offers" element={<OffersPage />} />
          </Routes>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}