import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Headphones,
  Laptop,
  Smartphone,
  Watch,
  ShieldCheck,
  Truck,
  Headset,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";

const categories = [
  { name: "Smartphones", icon: Smartphone },
  { name: "Laptops", icon: Laptop },
  { name: "Headphones", icon: Headphones },
  { name: "Smart Watches", icon: Watch },
];

function Home({ search = "" }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to load products. Please check that your backend and MongoDB are running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const availableCategories = useMemo(
    () => [
      "All",
      ...new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      ),
    ],
    [products]
  );

  const filteredProducts = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return products
      .filter((product) => {
        const matchesCategory =
          category === "All" || product.category === category;

        const matchesSearch =
          (product.name || "").toLowerCase().includes(searchText) ||
          (product.brand || "").toLowerCase().includes(searchText) ||
          (product.category || "").toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "low-high") return a.price - b.price;
        if (sortBy === "high-low") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0;
      });
  }, [products, category, search, sortBy]);

  const selectCategory = (name) => {
    const matched = availableCategories.find(
      (item) => item.toLowerCase() === name.toLowerCase()
    );

    setCategory(matched || "All");
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>

        <div className="hero-content">
          <div className="hero-label">
            <Sparkles size={15} />
            THE FUTURE OF TECHNOLOGY
          </div>

          <h1>
            Upgrade Your
            <br />
            World With
            <br />
            <span>Smart Technology.</span>
          </h1>

          <p>
            Discover innovative gadgets, powerful devices and
            next-generation technology designed for your everyday life.
          </p>

          <div className="hero-buttons">
            <a href="#products" className="hero-primary-btn">
              Explore Collection <ArrowRight size={19} />
            </a>

            <a href="#categories" className="hero-secondary-btn">
              Discover More
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-item">
              <strong>100%</strong>
              <span>Quality Focus</span>
            </div>
            <div className="trust-item">
              <strong>Modern</strong>
              <span>Tech Collection</span>
            </div>
            <div className="trust-item">
              <strong>Secure</strong>
              <span>Shopping</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-glow"></div>

          <div className="hero-floating-card floating-top">
            <span className="floating-icon">
              <Sparkles size={17} />
            </span>
            <div>
              <strong>Next Generation</strong>
              <small>Technology Collection</small>
            </div>
          </div>

          <img
            className="hero-main-image"
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000"
            alt="Modern technology gadgets"
          />

          <div className="hero-floating-card floating-bottom">
            <span className="floating-icon">
              <ArrowUpRight size={19} />
            </span>
            <div>
              <strong>Explore Innovation</strong>
              <small>Find your next favourite gadget</small>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits-section">
        <div className="benefit">
          <div className="benefit-icon"><Truck /></div>
          <div>
            <h3>Reliable Delivery</h3>
            <p>Convenient shopping experience</p>
          </div>
        </div>

        <div className="benefit">
          <div className="benefit-icon"><ShieldCheck /></div>
          <div>
            <h3>Quality Products</h3>
            <p>Carefully selected gadgets</p>
          </div>
        </div>

        <div className="benefit">
          <div className="benefit-icon"><RefreshCw /></div>
          <div>
            <h3>Easy Shopping</h3>
            <p>Simple and smooth experience</p>
          </div>
        </div>

        <div className="benefit">
          <div className="benefit-icon"><Headset /></div>
          <div>
            <h3>Customer Support</h3>
            <p>We're here to help</p>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section section-container" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">BROWSE COLLECTION</span>
            <h2>Shop By <span>Category</span></h2>
            <p>Explore technology made for your lifestyle.</p>
          </div>
        </div>

        <div className="category-grid">
          {categories.map(({ name, icon: Icon }, index) => (
            <button
              className={`category-card category-card-${index + 1}`}
              key={name}
              onClick={() => selectCategory(name)}
            >
              <span className="category-icon"><Icon size={29} /></span>
              <span className="category-name">{name}</span>
              <ArrowUpRight size={19} className="category-arrow" />
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section section-container" id="products">
        <div className="section-heading product-heading">
          <div>
            <span className="section-eyebrow">OUR COLLECTION</span>
            <h2>Explore Our <span>Gadgets</span></h2>
            <p>Find the perfect technology for your world.</p>
          </div>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default Sorting</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div className="filter-list">
          {availableCategories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "filter-btn active" : "filter-btn"}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="state-message">
            <div className="loading-spinner"></div>
            <h3>Loading amazing gadgets...</h3>
          </div>
        ) : error ? (
          <div className="state-message error-state">
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button className="hero-primary-btn" onClick={fetchProducts}>
              Try Again
            </button>
          </div>
        ) : filteredProducts.length > 0 ? (
          <>
            <div className="products-grid">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  index={index}
                />
              ))}
            </div>
            <p className="product-count">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </>
        ) : (
          <div className="state-message">
            <h3>No products found</h3>
            <p>Try changing your search or category.</p>
            <button
              className="filter-btn active"
              onClick={() => {
                setCategory("All");
              }}
            >
              View All Products
            </button>
          </div>
        )}
      </section>

      {/* PROMO BANNER */}
      <section className="promo-section section-container">
        <div className="promo-content">
          <span className="section-eyebrow">TECHNOLOGY MEETS STYLE</span>
          <h2>
            Make Every Day
            <br />
            <span>More Innovative.</span>
          </h2>
          <p>
            Discover your next favourite device from our growing gadget
            collection.
          </p>
          <a href="#products" className="promo-button">
            Shop Collection <ArrowRight size={18} />
          </a>
        </div>

        <div className="promo-decoration">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900"
            alt="Technology workspace"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section section-container" id="about">
        <span className="section-eyebrow">ABOUT GADGETVERSE</span>
        <h2>Technology for a <span>Smarter Tomorrow.</span></h2>
        <p>
          GadgetVerse is a demonstration e-commerce project created to
          explore modern online shopping, product discovery and a smooth
          user experience.
        </p>
      </section>
    </main>
  );
}

export default Home;