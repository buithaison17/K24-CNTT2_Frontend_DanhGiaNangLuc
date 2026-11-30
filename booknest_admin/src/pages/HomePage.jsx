import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import ProductTable from "../components/ProductTable";
import api from "../api/axiosClient";
import useProductSearch from "../hooks/useProductSearch";

const PAGE_LIMIT = 8;

const HomePage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();

    const urlQ = searchParams.get("q") || "";
    const urlCategory = searchParams.get("category") || "";
    const urlStatus = searchParams.get("status") || "";
    const rawPage = Number(searchParams.get("page") || 1);
    const urlPage = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

    const [searchInput, setSearchInput] = useState(urlQ);
    const [categories, setCategories] = useState([]);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [toast, setToast] = useState(null);

    const {
        data: products,
        total,
        loading,
        error,
        refetch,
    } = useProductSearch({
        q: urlQ,
        category: urlCategory,
        status: urlStatus,
        page: urlPage,
        limit: PAGE_LIMIT,
    });

    const totalPages = Math.max(1, Math.ceil(total / PAGE_LIMIT));

    // Đồng bộ ô tìm kiếm khi URL thay đổi (ví dụ Back/Forward hoặc mở URL trực tiếp)
    useEffect(() => {
        setSearchInput(urlQ);
    }, [urlQ]);

    // Debounce 500ms cho ô tìm kiếm
    useEffect(() => {
        const trimmed = searchInput.trim();
        if (trimmed === urlQ.trim()) return;

        const timer = setTimeout(() => {
            const next = new URLSearchParams(searchParams);
            if (trimmed) {
                next.set("q", trimmed);
            } else {
                next.delete("q");
            }
            next.set("page", "1");
            setSearchParams(next);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchInput, urlQ, searchParams, setSearchParams]);

    // Tải danh sách danh mục từ API
    useEffect(() => {
        let cancelled = false;
        api.get("/categories")
            .then((res) => {
                if (!cancelled) setCategories(res.data || []);
            })
            .catch(() => {});
        return () => {
            cancelled = true;
        };
    }, []);

    // Hiển thị toast nếu điều hướng từ trang thêm/sửa về
    useEffect(() => {
        if (location.state?.toast) {
            setToast(location.state.toast);
            navigate(location.pathname + location.search, {
                replace: true,
                state: {},
            });
        }
    }, [location, navigate]);

    // Tự ẩn toast sau 3 giây
    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(null), 3000);
        return () => clearTimeout(timer);
    }, [toast]);

    const categoriesMap = useMemo(() => {
        const map = {};
        categories.forEach((c) => {
            map[c.id] = c.name;
        });
        return map;
    }, [categories]);

    const updateFilterParam = (key, value) => {
        const next = new URLSearchParams(searchParams);
        if (value) {
            next.set(key, value);
        } else {
            next.delete(key);
        }
        next.set("page", "1");
        setSearchParams(next);
    };

    const goToPage = (nextPage) => {
        const clamped = Math.max(1, Math.min(totalPages, nextPage));
        const next = new URLSearchParams(searchParams);
        next.set("page", String(clamped));
        setSearchParams(next);
    };

    const handleConfirmDelete = async () => {
        if (!deleteTarget || deleting) return;
        setDeleting(true);
        try {
            await api.delete(`/products/${deleteTarget.id}`);
            setDeleteTarget(null);
            setToast({
                type: "success",
                message: "Đã xoá sản phẩm thành công",
            });
            if (products.length === 1 && urlPage > 1) {
                goToPage(urlPage - 1);
            } else {
                refetch();
            }
        } catch (err) {
            setDeleteTarget(null);
            setToast({
                type: "error",
                message:
                    err?.response?.data?.message ||
                    "Xoá sản phẩm thất bại, vui lòng thử lại",
            });
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="page-container">
            <main className="page-toolbar">
                <h1>Sản phẩm</h1>
                <button
                    type="button"
                    onClick={() => navigate("/products/new")}
                    className="add-button"
                    data-testid="add-button"
                >
                    Thêm sản phẩm
                </button>
            </main>

            <section className="filter-bar">
                <input
                    type="text"
                    className="filter-input"
                    data-testid="search-input"
                    placeholder="Tìm theo tên hoặc SKU..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                />
                <select
                    className="filter-select"
                    data-testid="category-filter"
                    value={urlCategory}
                    onChange={(e) =>
                        updateFilterParam("category", e.target.value)
                    }
                >
                    <option value="">Tất cả</option>
                    {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name}
                        </option>
                    ))}
                </select>
                <select
                    className="filter-select"
                    data-testid="status-filter"
                    value={urlStatus}
                    onChange={(e) =>
                        updateFilterParam("status", e.target.value)
                    }
                >
                    <option value="">Tất cả</option>
                    <option value="active">Đang phát hành</option>
                    <option value="inactive">Ngừng phát hành</option>
                </select>
            </section>

            {loading && (
                <div className="state-box" data-testid="loading-state">
                    Đang tải dữ liệu...
                </div>
            )}

            {!loading && error && (
                <div className="state-box state-error" data-testid="error-state">
                    <div>Đã xảy ra lỗi vui lòng thử lại</div>
                    <button
                        type="button"
                        className="btn btn-retry"
                        onClick={refetch}
                    >
                        Thử lại
                    </button>
                </div>
            )}

            {!loading && !error && products.length === 0 && (
                <div className="state-box" data-testid="empty-state">
                    Danh sách sản phẩm trống
                </div>
            )}

            {!loading && !error && products.length > 0 && (
                <>
                    <ProductTable
                        products={products}
                        categoriesMap={categoriesMap}
                        onDelete={(product) => setDeleteTarget(product)}
                    />
                    <div className="pagination">
                        <button
                            type="button"
                            className="btn btn-page"
                            data-testid="page-prev"
                            disabled={urlPage <= 1}
                            onClick={() => goToPage(urlPage - 1)}
                        >
                            Trước
                        </button>
                        <span
                            className="page-current"
                            data-testid="page-current"
                        >
                            {urlPage} / {totalPages}
                        </span>
                        <button
                            type="button"
                            className="btn btn-page"
                            data-testid="page-next"
                            disabled={urlPage >= totalPages}
                            onClick={() => goToPage(urlPage + 1)}
                        >
                            Sau
                        </button>
                    </div>
                </>
            )}

            {deleteTarget && (
                <div className="modal-backdrop">
                    <div
                        className="confirm-dialog"
                        data-testid="confirm-dialog"
                        role="dialog"
                        aria-modal="true"
                    >
                        <h3>Xác nhận xoá</h3>
                        <p>
                            Bạn có chắc chắn muốn xoá sản phẩm{" "}
                            <strong>{deleteTarget.name}</strong>?
                        </p>
                        <div className="confirm-actions">
                            <button
                                type="button"
                                className="btn btn-cancel"
                                data-testid="confirm-no"
                                disabled={deleting}
                                onClick={() => setDeleteTarget(null)}
                            >
                                Huỷ
                            </button>
                            <button
                                type="button"
                                className="btn btn-confirm-delete"
                                data-testid="confirm-yes"
                                disabled={deleting}
                                onClick={handleConfirmDelete}
                            >
                                {deleting ? "Đang xoá..." : "Đồng ý"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {toast && (
                <div
                    className={`toast ${
                        toast.type === "error" ? "toast-error" : "toast-success"
                    }`}
                    data-testid="toast"
                >
                    {toast.message}
                </div>
            )}
        </div>
    );
};

export default HomePage;
