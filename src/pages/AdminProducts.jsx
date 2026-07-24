import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { getProducts, deleteProduct, editProduct } from "../api/adminApi";
import "./AdminTable.css";

const PLACEHOLDER = "https://via.placeholder.com/60x60?text=N/A";

export default function AdminProducts() {
    const [products,   setProducts]   = useState([]);
    const [search,     setSearch]     = useState("");
    const [loading,    setLoading]    = useState(true);
    const [toast,      setToast]      = useState({ msg: "", type: "" });
    const [editRow,    setEditRow]    = useState(null);   // product being edited inline
    const [editForm,   setEditForm]   = useState({});
    const [saving,     setSaving]     = useState(false);
    const [deleting,   setDeleting]   = useState(null);   // id being deleted

    const showToast = (msg, type = "success") => {
        setToast({ msg, type });
        setTimeout(() => setToast({ msg: "", type: "" }), 3000);
    };

    const loadProducts = useCallback(async () => {
        try {
            setLoading(true);
            const res = await getProducts();
            setProducts(res.data?.products || res.data || []);
        } catch (err) {
            console.error(err);
            showToast("Failed to load products", "error");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { loadProducts(); }, [loadProducts]);

    /* ── delete ── */
    const handleDelete = async (id, title) => {
        if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
        setDeleting(id);
        try {
            await deleteProduct(id);
            showToast(`"${title}" deleted`);
            loadProducts();
        } catch (err) {
            console.error(err);
            showToast(err.response?.data?.message || "Failed to delete product", "error");
        } finally {
            setDeleting(null);
        }
    };

    /* ── open inline edit ── */
    const openEdit = (product) => {
        setEditRow(product._id);
        setEditForm({
            title:       product.title       || "",
            price:       product.price       || "",
            stock:       product.stock       ?? "",
            category:    product.category    || "",
            brand:       product.brand       || "",
            description: product.description || "",
        });
    };

    /* ── save inline edit ── */
    const handleSaveEdit = async (id) => {
        if (!editForm.title.trim())              { showToast("Title is required", "warn"); return; }
        if (!editForm.price || editForm.price <= 0) { showToast("Enter a valid price", "warn"); return; }
        setSaving(true);
        try {
            const fd = new FormData();
            fd.append("title",       editForm.title.trim());
            fd.append("price",       editForm.price);
            fd.append("stock",       editForm.stock);
            fd.append("category",    editForm.category.trim());
            fd.append("brand",       editForm.brand.trim());
            fd.append("description", editForm.description.trim());
            await editProduct(id, fd);
            showToast("Product updated successfully");
            setEditRow(null);
            loadProducts();
        } catch (err) {
            console.error(err);
            showToast(err.response?.data?.message || "Failed to update product", "error");
        } finally {
            setSaving(false);
        }
    };

    const filtered = products.filter((p) =>
        p.title?.toLowerCase().includes(search.toLowerCase()) ||
        p.category?.toLowerCase().includes(search.toLowerCase()) ||
        p.brand?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="at-page">
            {toast.msg && (
                <div className={`at-toast at-toast--${toast.type}`} role="alert">{toast.msg}</div>
            )}

            <div className="at-inner">
                {/* Header */}
                <div className="at-page-header">
                    <div>
                        <h1 className="at-page-title">Manage Products</h1>
                        <p className="at-page-sub">{products.length} product{products.length !== 1 ? "s" : ""} listed</p>
                    </div>
                    <div className="at-header-right">
                        <div className="at-search-wrap">
                            <span className="at-search-icon">🔍</span>
                            <input
                                type="text"
                                placeholder="Search title, category, brand…"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="at-search-input"
                            />
                        </div>
                        <Link to="/admin/add-product" className="at-add-btn">
                            + Add Product
                        </Link>
                    </div>
                </div>

                {/* Table card */}
                <div className="at-card">
                    {loading ? (
                        <div className="at-loading"><div className="at-spinner" /><p>Loading products…</p></div>
                    ) : filtered.length === 0 ? (
                        <div className="at-empty">
                            <p className="at-empty-icon">📦</p>
                            <p className="at-empty-title">{search ? "No products match your search" : "No products found"}</p>
                            <Link to="/admin/add-product" className="at-add-btn" style={{ marginTop: 12 }}>+ Add First Product</Link>
                        </div>
                    ) : (
                        <div className="at-table-wrap">
                            <table className="at-table">
                                <thead>
                                    <tr className="at-thead-row">
                                        <th className="at-th">#</th>
                                        <th className="at-th">Image</th>
                                        <th className="at-th">Title</th>
                                        <th className="at-th">Category</th>
                                        <th className="at-th">Brand</th>
                                        <th className="at-th">Price (₹)</th>
                                        <th className="at-th">Stock</th>
                                        <th className="at-th">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((product, idx) => {
                                        const isEditing = editRow === product._id;
                                        return (
                                            <tr key={product._id} className={`at-row ${isEditing ? "at-row--editing" : ""}`}>
                                                <td className="at-td at-td--num">{idx + 1}</td>

                                                {/* Image */}
                                                <td className="at-td">
                                                    <div className="at-prod-img-wrap">
                                                        <img
                                                            src={product.image?.url || PLACEHOLDER}
                                                            alt={product.title}
                                                            className="at-prod-img"
                                                            loading="lazy"
                                                            onError={(e) => { e.currentTarget.src = PLACEHOLDER; }}
                                                        />
                                                    </div>
                                                </td>

                                                {/* Title */}
                                                <td className="at-td at-td--title">
                                                    {isEditing ? (
                                                        <input
                                                            className="at-edit-input"
                                                            value={editForm.title}
                                                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                                        />
                                                    ) : (
                                                        <span className="at-prod-title">{product.title}</span>
                                                    )}
                                                </td>

                                                {/* Category */}
                                                <td className="at-td">
                                                    {isEditing ? (
                                                        <input
                                                            className="at-edit-input at-edit-input--sm"
                                                            value={editForm.category}
                                                            onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                                                            placeholder="Category"
                                                        />
                                                    ) : (
                                                        <span className="at-cat-badge">{product.category || "—"}</span>
                                                    )}
                                                </td>

                                                {/* Brand */}
                                                <td className="at-td">
                                                    {isEditing ? (
                                                        <input
                                                            className="at-edit-input at-edit-input--sm"
                                                            value={editForm.brand}
                                                            onChange={(e) => setEditForm({ ...editForm, brand: e.target.value })}
                                                            placeholder="Brand"
                                                        />
                                                    ) : (
                                                        product.brand || "—"
                                                    )}
                                                </td>

                                                {/* Price */}
                                                <td className="at-td">
                                                    {isEditing ? (
                                                        <input
                                                            type="number"
                                                            className="at-edit-input at-edit-input--num"
                                                            value={editForm.price}
                                                            onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                                                            min="0"
                                                        />
                                                    ) : (
                                                        <span className="at-price">₹{Number(product.price).toLocaleString("en-IN")}</span>
                                                    )}
                                                </td>

                                                {/* Stock */}
                                                <td className="at-td at-td--center">
                                                    {isEditing ? (
                                                        <input
                                                            type="number"
                                                            className="at-edit-input at-edit-input--num"
                                                            value={editForm.stock}
                                                            onChange={(e) => setEditForm({ ...editForm, stock: e.target.value })}
                                                            min="0"
                                                        />
                                                    ) : (
                                                        <span className={`at-stock ${product.stock === 0 ? "at-stock--out" : product.stock <= 5 ? "at-stock--low" : "at-stock--ok"}`}>
                                                            {product.stock === 0 ? "Out of Stock" : product.stock}
                                                        </span>
                                                    )}
                                                </td>

                                                {/* Actions */}
                                                <td className="at-td">
                                                    <div className="at-actions">
                                                        {isEditing ? (
                                                            <>
                                                                <button
                                                                    onClick={() => handleSaveEdit(product._id)}
                                                                    className="at-save-btn"
                                                                    disabled={saving}
                                                                >
                                                                    {saving ? "…" : "Save"}
                                                                </button>
                                                                <button
                                                                    onClick={() => setEditRow(null)}
                                                                    className="at-cancel-edit-btn"
                                                                >
                                                                    Cancel
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <button
                                                                    onClick={() => openEdit(product)}
                                                                    className="at-edit-btn"
                                                                >
                                                                    Edit
                                                                </button>
                                                                <button
                                                                    onClick={() => handleDelete(product._id, product.title)}
                                                                    className="at-delete-btn"
                                                                    disabled={deleting === product._id}
                                                                >
                                                                    {deleting === product._id ? "…" : "Delete"}
                                                                </button>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {!loading && filtered.length > 0 && (
                    <p className="at-row-count">
                        Showing {filtered.length} of {products.length} products
                    </p>
                )}
            </div>
        </div>
    );
}
