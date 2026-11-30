const ProductRow = ({ product }) => {
    return (
        <tr>
            <td>{product.name}</td>
            <td>{product.sku}</td>
            <td>{product.category}</td>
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
                    <div className="status active">Đang phát hành</div>
                ) : (
                    <div className="status inactive">Ngừng phát hành</div>
                )}
            </td>
            <td>
                <div>
                    <button className="btn btn-edit">Sửa</button>
                    <button className="btn btn-delete">Xóa</button>
                </div>
            </td>
        </tr>
    );
};

export default ProductRow;
