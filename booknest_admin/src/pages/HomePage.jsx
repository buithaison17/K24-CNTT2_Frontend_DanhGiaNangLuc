import { useState } from "react";
import sample from "../data/sample";
import ProductTable from "../components/ProductTable";

const HomePage = () => {
    const [products, setProducts] = useState(sample);

    return (
        <div>
            <header className="home-title">BookNest Admin</header>
            <main>
                <h1>Sản phẩm</h1>
                <button className="add-button" datatest-id="add-button">
                    Thêm sản phẩm
                </button>
            </main>
            <ProductTable products={products}></ProductTable>
        </div>
    );
};

export default HomePage;
