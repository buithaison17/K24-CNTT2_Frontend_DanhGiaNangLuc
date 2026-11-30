import { useEffect, useState } from "react";
import api from "../api/axiosClient";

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

    const [categories, setCategories] = useState([]);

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

    const onSubmit = (event) => {
        const errors = {
            name: "",
            sku: "",
            category: "",
            price: "",
            stock: "",
            status: "",
        };
        event.preventDefault();
        const { name, sku, category, price, stock, status } = formData;
        if (name.trim().length() < 3 || name.trim().length()) {
            errors.name = "Tên từ 3 đến 100 kí tự";
        }
        if (!sku.match("^[A-Z]{2}-[0-9]{5}")) {
            errors.sku =
                "Sai dạng AB-12345: 2 chữ in hoa, dấu gạch ngang, 5 chữ số";
        }

        setFormErrors(errors);
    };

    return (
        <form method="post" onSubmit={onSubmit}>
            <div>
                <label htmlFor="name">Tên</label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                />
                <div>{formErrors.name}</div>
            </div>
            <div>
                <label htmlFor="sku">SKU</label>
                <input
                    type="text"
                    name="sku"
                    id="sku"
                    value={formData.sku}
                    onChange={handleChange}
                />
                <div>{formErrors.sku}</div>
            </div>
            <div>
                <label htmlFor="category">Category</label>
                <select
                    name="category"
                    id="category"
                    value={formData.category}
                    onChange={handleChange}
                >
                    <option value="">Chọn danh mục</option>
                    {categories.map((c) => (
                        <option key={c.id} id={c.id}>
                            {c.name}
                        </option>
                    ))}
                </select>
                <div>{formErrors.category}</div>
            </div>
            <div>
                <label htmlFor="price">Giá</label>
                <input
                    type="text"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                />
                <div>{formErrors.price}</div>
            </div>
            <div>
                <label htmlFor="price">Tồn kho</label>
                <input
                    type="text"
                    id="stock"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                />
                <div>{formErrors.stock}</div>
            </div>
            <div>
                <label htmlFor="status">Trạng thái</label>
                <input
                    type="text"
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                />
                <div>{formErrors.status}</div>
            </div>
            <div>
                <button>Hủy</button>
                <button>Lưu</button>
            </div>
        </form>
    );
};

export default AddProduct;
