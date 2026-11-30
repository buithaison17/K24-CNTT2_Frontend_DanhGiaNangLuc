import ProductRow from "./ProductRow";

const ProductTable = ({ products }) => {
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
                        <ProductRow product={product}></ProductRow>
                    ))}
                </tbody>
            </table>
            {products.map((product) => (
                <div className="product-card">
                    <div className="product-card-item">
                        <div>Tên</div>
                        <div>{product.name}</div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductTable;
