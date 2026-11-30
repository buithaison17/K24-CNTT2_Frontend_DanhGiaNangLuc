import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import { useNavigate, useParams } from "react-router-dom";

const INITIAL_ERRORS = {
    name: "",
    sku: "",
    category: "",
    price: "",
    stock: "",
    status: "",
};

const AddProduct = () => {
    const [formData, setFormData] = useState({
        name: "",
        sku: "",
        category: "",
        price: "",
        stock: "",
        status: "active",
    });
    const [formErrors, setFormErrors] = useState(INITIAL_ERRORS);
    const [submitError, setSubmitError] = useState("");
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(false);
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (!id) return;
        let cancelled = false;
        setInitialLoading(true);
        api.get(`/products/${id}`)
            .then((result) => {
                if (!cancelled) {
                    setFormData({
                        name: result.data.name ?? "",
                        sku: result.data.sku ?? "",
                        category: result.data.category ?? "",
                        price: result.data.price ?? "",
                        stock: result.data.stock ?? "",
                        status: result.data.status ?? "active",
                    });
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    setSubmitError(
                        err?.response?.data?.message ||
                            "Không thể tải thông tin sản phẩm"
                    );
                }
            })
            .finally(() => {
                if (!cancelled) setInitialLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, [id]);

    useEffect(() => {
        let cancelled = false;
        api.get("/categories")
            .then((result) => {
                if (!cancelled) setCategories(result.data || []);
            })
            .catch(() => {});
        return () => {
            cancelled = true;
        };
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (formErrors[name]) {
            setFormErrors((prev) => ({ ...prev, [name]: "" }));
        }
        if (submitError) setSubmitError("");
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        const errors = { ...INITIAL_ERRORS };
        const { name, sku, category, price, stock } = formData;

        if (name.trim().length < 3 || name.trim().length > 100) {
            errors.name = "Tên sản phẩm từ 3 đến 100 ký tự";
        }
        if (!/^[A-Z]{2}-\d{5}$/.test(sku)) {
            errors.sku =
                "SKU có dạng AB-12345 (2 chữ in hoa, dấu gạch ngang, 5 chữ số)";
        }
        if (!category.trim()) {
            errors.category = "Danh mục không được để trống";
        }
        if (price === "" || price === null || !(Number(price) > 0)) {
            errors.price = "Giá phải lớn hơn 0";
        }
        if (
            stock === "" ||
            stock === null ||
            !Number.isInteger(Number(stock)) ||
            Number(stock) < 0
        ) {
            errors.stock = "Tồn kho là số nguyên không âm";
        }

        const hasError = Object.values(errors).some((c) => c !== "");
        if (hasError) {
            setFormErrors(errors);
            return;
        }

        setLoading(true);
        setSubmitError("");
        try {
            const payload = {
                ...formData,
                name: formData.name.trim(),
                price: Number(formData.price),
                stock: Number(formData.stock),
            };
            if (!id) {
                await api.post("/products", payload);
                navigate("/products", {
                    state: {
                        toast: {
                            type: "success",
                            message: "Đã thêm sản phẩm thành công",
                        },
                    },
                });
            } else {
                await api.put(`/products/${id}`, payload);
                navigate("/products", {
                    state: {
                        toast: {
                            type: "success",
                            message: "Đã cập nhật sản phẩm thành công",
                        },
                    },
                });
            }
        } catch (err) {
            const field = err?.response?.data?.field;
            const message =
                err?.response?.data?.message ||
                "Đã xảy ra lỗi khi lưu sản phẩm";
            if (field && field in INITIAL_ERRORS) {
                setFormErrors((prev) => ({ ...prev, [field]: message }));
            } else {
                setSubmitError(message);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-page">
            <div className="form-card">
                <h1>{id ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h1>
                {initialLoading ? (
                    <div className="state-box">Đang tải thông tin sản phẩm...</div>
                ) : (
                    <form method="post" onSubmit={onSubmit} noValidate>
                        {submitError && (
                            <div className="form-alert">{submitError}</div>
                        )}
                        <div className="form-group">
                            <label htmlFor="name">Tên</label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Nhập tên sản phẩm"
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
                                placeholder="Ví dụ: VH-00001"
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
                                    <option key={c.id} value={c.id}>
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
                                <label htmlFor="price">Giá (đ)</label>
                                <input
                                    type="number"
                                    id="price"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="Ví dụ: 120000"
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
                                    type="number"
                                    id="stock"
                                    name="stock"
                                    value={formData.stock}
                                    onChange={handleChange}
                                    placeholder="Ví dụ: 10"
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
                            <button
                                type="button"
                                className="btn btn-cancel"
                                onClick={() => navigate("/products")}
                            >
                                Huỷ
                            </button>
                            <button
                                type="submit"
                                className="btn btn-submit"
                                disabled={loading}
                            >
                                {loading ? "Đang lưu..." : "Lưu"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default AddProduct;
