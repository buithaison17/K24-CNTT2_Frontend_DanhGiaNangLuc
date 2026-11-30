import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import { useNavigate, useParams } from "react-router-dom";

const AddProduct = () => {
    const [formData, setFormData] = useState({
        name: "",
        sku: "",
        category: "",
        price: "",
        stock: "",
        status: "active",
    });
    const [formErrors, setFormErrors] = useState({
        name: "",
        sku: "",
        category: "",
        price: "",
        stock: "",
        status: "",
    });
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);
    const { id } = useParams();

    useEffect(() => {
        const init = async () => {
            await api.get(`/products/${id}`).then((result) => {
                setFormData(result.data);
            });
        };
        init();
    }, []);

    useEffect(() => {
        const init = async () => {
            await api
                .get("/categories")
                .then((result) => setCategories(result.data));
        };
        init();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({ ...formData, [name]: value });
    };

    const onSubmit = async (event) => {
        const errors = {
            name: "",
            sku: "",
            category: "",
            price: "",
            stock: "",
            status: "",
        };
        event.preventDefault();
        const { name, sku, category, price, stock } = formData;
        if (name.trim().length < 3 || name.trim().length > 100) {
            errors.name = "Tên từ 3 đến 100 kí tự";
        }
        if (!sku.match("^[A-Z]{2}-[0-9]{5}")) {
            errors.sku =
                "Sai dạng AB-12345: 2 chữ in hoa, dấu gạch ngang, 5 chữ số";
        }
        if (!category.trim()) {
            errors.category = "Danh mục không được để trống";
        }
        if (!Number(price) || Number(price) <= 0) {
            errors.price = "Giá tiền phải lớn hơn không";
        }
        if (
            !Number.isInteger(Number(stock)) ||
            !Number(stock) ||
            Number(stock) < 0
        ) {
            errors.stock = "Tồn kho không âm";
        }

        const isValid = Object.values(errors).some((c) => c !== "");
        if (isValid) {
            setFormErrors(errors);
            return;
        }

        // Thêm sản phẩm
        setLoading(true);
        if (!id) {
            await api
                .post("/products", formData)
                .then((result) => {
                    console.log(result);
                    navigate("/products");
                })
                .finally(() => setLoading(false));
        } else {
            await api
                .put(`/products/${id}`, formData)
                .then((result) => {
                    console.log(result);
                    navigate("/products");
                })
                .finally(() => setLoading(false));
        }
    };

    return (
        <div className="form-page">
            <div className="form-card">
                <h1>{id ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h1>
                <form method="post" onSubmit={onSubmit}>
                    <div className="form-group">
                        <label htmlFor="name">Tên</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        {formErrors.name && (
                            <div className="form-error">{formErrors.name}</div>
                        )}
                    </div>
                    <div className="form-group">
                        <label htmlFor="sku">SKU</label>
                        <input
                            type="text"
                            name="sku"
                            id="sku"
                            value={formData.sku}
                            onChange={handleChange}
                        />
                        {formErrors.sku && (
                            <div className="form-error">{formErrors.sku}</div>
                        )}
                    </div>
                    <div className="form-group">
                        <label htmlFor="category">Danh mục</label>
                        <select
                            name="category"
                            id="category"
                            value={formData.category}
                            onChange={handleChange}
                        >
                            <option value="">Chọn danh mục</option>
                            {categories.map((c) => (
                                <option key={c.id} id={c.id} value={c.id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                        {formErrors.category && (
                            <div className="form-error">
                                {formErrors.category}
                            </div>
                        )}
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="price">Giá</label>
                            <input
                                type="text"
                                id="price"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                            />
                            {formErrors.price && (
                                <div className="form-error">
                                    {formErrors.price}
                                </div>
                            )}
                        </div>
                        <div className="form-group">
                            <label htmlFor="stock">Tồn kho</label>
                            <input
                                type="text"
                                id="stock"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                            />
                            {formErrors.stock && (
                                <div className="form-error">
                                    {formErrors.stock}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="status">Trạng thái</label>
                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="active">Đang phát hành</option>
                            <option value="inactive">Ngừng phát hành</option>
                        </select>
                        {formErrors.status && (
                            <div className="form-error">
                                {formErrors.status}
                            </div>
                        )}
                    </div>
                    <div className="form-actions">
                        <button onClick={() => navigate("/products")} type="button" className="btn btn-cancel">
                            Hủy
                        </button>
                        <button className="btn btn-submit" disabled={loading}>
                            Lưu
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddProduct;
