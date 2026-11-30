// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).

import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AddProduct from "./pages/AddProduct";

// Xoá đoạn return bên dưới khi bắt đầu làm bài.
export default function App() {
    return (
        <Routes>
            <Route path="/products" element={<HomePage></HomePage>}></Route>
            <Route
                path="/products/new"
                element={<AddProduct></AddProduct>}
            ></Route>
        </Routes>
    );
}
