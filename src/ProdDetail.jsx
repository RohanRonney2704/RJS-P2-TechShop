import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import productsData from "./MainProdData";
import "./ProdDetail.css";

const tabs = ["Specifications", "Overview", "Reviews"];

export default function ProductDetail() {
    const { id } = useParams();
    const product = productsData.find((p) => p.id === Number(id));

    const [activeImage, setActiveImage] = useState(0);
    const [activeTab, setActiveTab] = useState("Specifications");

    if (!product) return <p className="NotFound">Product not found.</p>;

    const relatedProducts = productsData
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    return (
        <div className="ProductDetail">
            <div className="PD-Top">
                <div className="PD-Gallery">
                    <div className="PD-Thumbs">
                        {product.images.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt={`${product.title} ${index + 1}`}
                                className={index === activeImage ? "PD-Thumb active" : "PD-Thumb"}
                                onClick={() => setActiveImage(index)}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `https://placehold.co/100x100?text=${index + 1}`;
                                }}
                            />
                        ))}
                    </div>
                    <img
                        src={product.images[activeImage]}
                        alt={product.title}
                        className="PD-MainImage"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = `https://placehold.co/400x400?text=${encodeURIComponent(product.title)}`;
                        }}
                    />
                </div>

                <div className="PD-Info">
                    <h1>{product.title}</h1>
                    <p className="PD-Subtitle">{product.info}</p>
                    <p className="PD-Rating">
                        {"★".repeat(product.rateCount)}{"☆".repeat(5 - product.rateCount)}
                        {" | "}{product.ratings.toLocaleString()} Ratings
                    </p>

                    <div className="PD-PriceBlock">
                        <span className="PD-Price">₹{product.finalPrice.toLocaleString()}</span>
                        <span className="PD-OldPrice">₹{product.originalPrice.toLocaleString()}</span>
                        <span className="PD-InStock">✓ In Stock</span>
                    </div>
                    <p className="PD-Savings">
                        You save: ₹{(product.originalPrice - product.finalPrice).toLocaleString()}
                        {" "}({Math.round(((product.originalPrice - product.finalPrice) / product.originalPrice) * 100)}%)
                    </p>

                    <div className="PD-Offers">
                        <h3>Offers and Discounts</h3>
                        <div className="PD-OfferRow">
                            <span>No Cost EMI on Credit Card</span>
                            <span>Pay Later &amp; Avail Cashback</span>
                        </div>
                    </div>

                    <button className="PD-AddToCart">Add to cart</button>
                </div>
            </div>

            <div className="PD-Tabs">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        className={tab === activeTab ? "PD-Tab active" : "PD-Tab"}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === "Specifications" && (
                <div className="PD-Specs">
                    <div><span>Brand</span><span>{product.brand}</span></div>
                    <div><span>Model</span><span>{product.title}</span></div>
                    <div><span>Category</span><span>{product.category}</span></div>
                    <div><span>Type</span><span>{product.type}</span></div>
                    <div><span>Connectivity</span><span>{product.connectivity}</span></div>
                </div>
            )}
            {activeTab === "Overview" && <p className="PD-TabContent">{product.info}</p>}
            {activeTab === "Reviews" && <p className="PD-TabContent">No reviews yet.</p>}

            <div className="PD-Related">
                <h2>Related Products</h2>
                <div className="PD-RelatedGrid">
                    {relatedProducts.map((p) => (
                        <Link to={`/product-details/${p.id}`} className="PD-RelatedCard" key={p.id}>
                            <img
                                src={p.images[0]}
                                alt={p.title}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `https://placehold.co/200x150?text=${encodeURIComponent(p.title)}`;
                                }}
                            />
                            <h4>{p.title}</h4>
                            <p>{p.info}</p>
                            <p>
                                ₹{p.finalPrice.toLocaleString()} <s>₹{p.originalPrice.toLocaleString()}</s>
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}