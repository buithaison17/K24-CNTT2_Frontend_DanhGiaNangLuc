import { useNavigate } from "react-router-dom";
import ProductRow from "./ProductRow";

const ProductTable = ({ products, onDelete }) => {
    const navigate = useNavigate();

    return (
        <div className="product-page">
            <table>
                <thead>
                    <tr>
                        <th>Tên</th>
                        <th>SKU</th>
                        <th>Danh mục</th>
                        <th>Giá</th>
                        <th>Tồn kho</th>
                        <th>Trạng thái</th>
                        <th>Thao tác</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <ProductRow
                            key={product.id}
                            product={product}
                            onDelete={onDelete}
                        />
                    ))}
                </tbody>
            </table>
            <div className="product-page-responsive">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="product-card-item">
                            <span className="card-label">Tên</span>
                            <span className="card-value">{product.name}</span>
                        </div>
                        <div className="product-card-item">
                            <span className="card-label">SKU</span>
                            <span className="card-value">{product.sku}</span>
                        </div>
                        <div className="product-card-item">
                            <span className="card-label">Danh mục</span>
                            <span className="card-value">
                                {product.category}
                            </span>
                        </div>
                        <div className="product-card-item">
                            <span className="card-label">Giá</span>
                            <span className="card-value">
                                {product.price.toLocaleString("vi-VN")} đ
                            </span>
                        </div>
                        <div className="product-card-item">
                            <span className="card-label">Tồn kho</span>
                            <span className="card-value">
                                {product.stock !== 0 ? (
                                    product.stock
                                ) : (
                                    <span className="out-stock">Hết hàng</span>
                                )}
                            </span>
                        </div>
                        <div className="product-card-item">
                            <span className="card-label">Trạng thái</span>
                            <span className="card-value">
                                {product.status === "active" ? (
                                    <span className="status active">
                                        Đang phát hành
                                    </span>
                                ) : (
                                    <span className="status inactive">
                                        Ngừng phát hành
                                    </span>
                                )}
                            </span>
                        </div>
                        <div className="product-card-item">
                            <span className="card-label">Thao tác</span>
                            <div className="action">
                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate(`/products/${product.id}/edit`)
                                    }
                                    className="btn btn-edit"
                                >
                                    Sửa
                                </button>
                                <button
                                    type="button"
                                    onClick={() => onDelete?.(product)}
                                    className="btn btn-delete"
                                >
                                    Xoá
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductTable;
