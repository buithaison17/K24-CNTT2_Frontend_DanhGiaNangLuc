import { Link, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AddProduct from "./pages/AddProduct";

export default function App() {
    return (
        <div className="app-shell">
            <header className="home-title">
                <Link to="/products" className="brand-link">
                    BookNest Admin
                </Link>
            </header>
            <Routes>
                <Route path="/" element={<Navigate to="/products" replace />} />
                <Route path="/products" element={<HomePage />} />
                <Route path="/products/new" element={<AddProduct />} />
                <Route path="/products/:id/edit" element={<AddProduct />} />
            </Routes>
        </div>
    );
}
