import { useState } from "react";
import { Link } from "react-router-dom";
import productsData from './MainProdData';
import './MainCore.css';

const categories = ['All', 'Headphones', 'Earbuds', 'Earphones', 'Neckbands'];

export default function MainLine({ onAddToCart }) {
    const [activeCategory, setActiveCategory] = useState('All');
    const mainProduct = productsData.find((p) => p.tag === 'hero-product');
    const featuredProducts = productsData.filter((p) => p.tag === 'featured-product');
    const visibleProducts = activeCategory === 'All'
        ? productsData
        : productsData.filter((p) => p.category === activeCategory);

    return (
        <main className="Main-Line">
            {mainProduct && (
                <section className="Hero">
                    <img
                        src={mainProduct.heroImage}
                        alt={mainProduct.title}
                        className="Hero-Img"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = `https://placehold.co/400x300?text=${encodeURIComponent(mainProduct.title)}`;
                        }}
                    />
                    <div className="Hero-Info">
                        <h1>{mainProduct.tagline}</h1>
                        <p className="HeroPrice-Tag">
                            ₹{mainProduct.finalPrice} <s>₹{mainProduct.originalPrice}</s>
                        </p>
                        <button className="CB">Shop Now</button>
                    </div>
                </section>
            )}

            <section className="Featured-Products">
                <h2 className="TP-TitleCard">Featured Products</h2>
                <div className="Featured-Row">
                    {featuredProducts.map((product) => (
                        <div className="FeaturedCard" key={product.id}>
                            <img src={product.images[0]} alt={product.title}
                                className="FeaturedCard-Img"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `https://placehold.co/200x150?text=${encodeURIComponent(product.title)}`;
                                }}
                            />
                        </div>
                    ))}
                </div>
            </section>

            <section className="Top-Products">
                <h2 className="TP-TitleCard">Top Products</h2>
                <div className="Category-Tabs">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={cat === activeCategory ? 'active' : ''}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="Product-Grid">
                    {visibleProducts.map((product) => (
                        <Link to={`/product-details/${product.id}`} className="ProductCard" key={product.id}>
                            <img
                                src={product.images[0]}
                                alt={product.title}
                                className="ProductCard-Img"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `https://placehold.co/300x200?text=${encodeURIComponent(product.title)}`;
                                }}
                            />
                            <h3>{product.title}</h3>
                            <p className="ProductCard-Info">{product.info}</p>
                            <p>
                                ₹{product.finalPrice} <s> ₹{product.originalPrice}</s>
                            </p>
                            <button onClick={(e) => { e.preventDefault(); onAddToCart(product); }}>Add to cart</button>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}