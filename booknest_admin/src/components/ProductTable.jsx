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
                        <ProductRow
                            key={product.id}
                            product={product}
                        ></ProductRow>
                    ))}
                </tbody>
            </table>
            <div className="product-page-responsive">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="product-card-item">
                            <div>Tên</div>
                            <div>{product.name}</div>
                        </div>
                        <div className="product-card-item">
                            <div>SKU</div>
                            <div>{product.sku}</div>
                        </div>
                        <div className="product-card-item">
                            <div>Danh mục</div>
                            <div>{product.category}</div>
                        </div>
                        <div className="product-card-item">
                            <div>Giá</div>
                            <div>{product.price}</div>
                        </div>
                        <div className="product-card-item">
                            <div>Tồn kho</div>
                            <div>{product.stock}</div>
                        </div>
                        <div className="product-card-item">
                            <div>Trạng thái</div>
                            <div>{product.status}</div>
                        </div>
                        <div className="product-card-item">
                            <div>Thao tác</div>
                            <div className="action">
                                <button className="btn btn-edit">Sửa</button>
                                <button className="btn btn-delete">Xóa</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductTable;
