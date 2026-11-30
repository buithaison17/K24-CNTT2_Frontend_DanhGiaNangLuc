import { useEffect, useState } from "react";
import ProductTable from "../components/ProductTable";
import api from "../api/axiosClient";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const fetch = async () => {
        setLoading(true);
        setError("");
        await api
            .get("/products?page=1&limit=8")
            .then((result) => {
                setProducts(result.data.data);
            })
            .catch((err) => {
                console.log(err);
                setError(err.message);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        const init = async () => {
            await fetch();
        };
        init();
    }, []);

    return (
        <div>
            <header className="home-title">BookNest Admin</header>
            <main>
                <h1>Sản phẩm</h1>
                <button
                    onClick={() => navigate("/products/new")}
                    className="add-button"
                    datatest-id="add-button"
                >
                    Thêm sản phẩm
                </button>
            </main>
            {loading && <div>Đang tải dữ liệu</div>}
            {error !== "" && (
                <div>
                    <div>Đã xảy ra lỗi vui lòng thử lại</div>
                    <button onClick={fetch}>Thử lại</button>
                </div>
            )}
            {!loading &&
                error == "" &&
                (products.length == 0 ? (
                    <div>Danh sách sản phẩm trống</div>
                ) : (
                    <ProductTable products={products}></ProductTable>
                ))}
        </div>
    );
};

export default HomePage;
