import { useNavigate } from "react-router-dom";

const ProductRow = ({ product, categoriesMap = {}, onDelete }) => {
    const navigate = useNavigate();
    const categoryName = categoriesMap[product.category] || product.category;

    return (
        <tr data-testid="product-row">
            <td>{product.name}</td>
            <td>{product.sku}</td>
            <td>{categoryName}</td>
            <td>{product.price.toLocaleString("vi-VN")} đ</td>
            <td>
                {product.stock !== 0 ? (
                    product.stock
                ) : (
                    <div className="out-stock">Hết hàng</div>
                )}
            </td>
            <td>
                {product.status === "active" ? (
                    <div data-testid="product-status" className="status active">
                        Đang phát hành
                    </div>
                ) : (
                    <div data-testid="product-status" className="status inactive">
                        Ngừng phát hành
                    </div>
                )}
            </td>
            <td>
                <div className="action">
                    <button
                        type="button"
                        onClick={() => navigate(`/products/${product.id}/edit`)}
                        className="btn btn-edit"
                        data-testid="edit-button"
                    >
                        Sửa
                    </button>
                    <button
                        type="button"
                        onClick={() => onDelete?.(product)}
                        className="btn btn-delete"
                        data-testid="delete-button"
                    >
                        Xoá
                    </button>
                </div>
            </td>
        </tr>
    );
};

export default ProductRow;
