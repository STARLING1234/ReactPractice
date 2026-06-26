import React, { useState, useEffect, useRef, useCallback } from 'react';
import './index.css';

// Pre-defined static carousel slides showcasing featured makeup aesthetics
const CAROUSEL_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
    title: 'Luxury Lip Accents',
    subtitle: 'Discover our premium curated collections'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1200&auto=format&fit=crop',
    title: 'Radiant Foundation Glow',
    subtitle: 'Flawless finishes for every skin tone'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop',
    title: 'Vibrant Eyeshadow Palettes',
    subtitle: 'Express your true colorful self'
  }
];

const ITEMS_PER_PAGE = 8;

const index = () => {
  // --- Theme State ---
  const [theme, setTheme] = useState(() => {
    // Check local storage or fallback to system preference
    const savedTheme = localStorage.getItem('makeup-dashboard-theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // --- State Variables ---
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);

  // Carousel State
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Ref to track user typing intervals for debounce
  const debounceTimerRef = useRef(null);

  // --- Sync Theme to Document Root ---
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('makeup-dashboard-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // --- Carousel Logic ---
  const handleNextSlide = useCallback(() => {
    setCarouselIndex((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  }, []);

  const handlePrevSlide = () => {
    setCarouselIndex((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  };

  // Auto-play Carousel effect
  useEffect(() => {
    const interval = setInterval(handleNextSlide, 5000);
    return () => clearInterval(interval);
  }, [handleNextSlide]);

  // --- Initial Data Fetching ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://makeup-api.herokuapp.com/api/v1/products.json');
        if (!response.ok) throw new Error('Failed to retrieve products data.');

        const data = await response.json();
        setProducts(data);
        setFilteredProducts(data);

        // Extract and isolate unique valid brand profiles alphabetically
        const uniqueBrands = [...new Set(data.map(item => item.brand))]
          .filter(brand => brand && brand.trim() !== '')
          .sort();
        setBrands(uniqueBrands);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // --- Unified Filtering Logic (Search & Brand Selection) ---
  const applyFilters = useCallback((search, brand) => {
    let result = [...products];

    // 1. Filter selectively by exact Brand Match if selected
    if (brand) {
      result = result.filter((p) => p.brand?.toLowerCase() === brand.toLowerCase());
    }

    // 2. Filter dynamically by Search Input
    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name?.toLowerCase().includes(query) ||
          p.product_type?.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(result);
    setCurrentPage(1); // Reset back to pagination block 1 on state mutations
  }, [products]);

  // --- Debounce Strategy Implementation ---
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    // Clear active timeouts before setting up replacement frames
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      applyFilters(value, selectedBrand);
    }, 400); // 400ms delay window
  };

  const handleBrandChange = (e) => {
    const value = e.target.value;
    setSelectedBrand(value);
    // Dropdowns trigger filter states instantly
    applyFilters(searchQuery, value);
  };

  // Clear running debounce threads when cleaning hooks
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  // --- Pagination Compute Frames ---
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="dashboard-container">
      {/* Top Header Row with Luxury Brand Title and Theme Toggle */}
      <header className="dashboard-header">
        <h1 className="brand-logo">Glow&Co.</h1>
        <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
          {theme === 'light' ? (
            <span className="theme-icon">&#9790; <span className="theme-text">Dark Mode</span></span>
          ) : (
            <span className="theme-icon">&#9728; <span className="theme-text">Light Mode</span></span>
          )}
        </button>
      </header>

      {/* Dynamic Native Hero Carousel */}
      <div className="hero-slider">
        <div
          className="slider-track"
          style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
        >
          {CAROUSEL_SLIDES.map((slide) => (
            <div className="slide" key={slide.id}>
              <img src={slide.image} alt={slide.title} className="slide-image" />
              <div className="slide-overlay">
                <h2>{slide.title}</h2>
                <p>{slide.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="slider-btn prev" onClick={handlePrevSlide}>&#10094;</button>
        <button className="slider-btn next" onClick={handleNextSlide}>&#10095;</button>
        <div className="slider-dots">
          {CAROUSEL_SLIDES.map((_, idx) => (
            <span
              key={idx}
              className={`dot ${idx === carouselIndex ? 'active' : ''}`}
              onClick={() => setCarouselIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Control Sub-Panel (Search Filters & Interactive Selection Dropdowns) */}
      <div className="filter-panel">
        <div className="search-input-wrapper">
          <span className="search-icon">&#128269;</span>
          <input
            type="text"
            placeholder="Search cosmetics by product names or item categories..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="search-field"
          />
        </div>
        <div className="select-dropdown-wrapper">
          <select value={selectedBrand} onChange={handleBrandChange} className="brand-dropdown">
            <option value="">All Brands</option>
            {brands.map((brand, i) => (
              <option key={i} value={brand}>
                {brand.charAt(0).toUpperCase() + brand.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Primary Display Windows */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Analyzing product variants...</p>
        </div>
      ) : error ? (
        <div className="error-message-wrapper">
          <p><strong>Error Occurred:</strong> {error}</p>
        </div>
      ) : (
        <>
          <div className="results-counter">
            Showing {filteredProducts.length} unique items matching parameters
          </div>

          <div className="products-grid">
            {paginatedProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="image-frame">
                  <img
                    src={product.api_featured_image || 'https://images.unsplash.com/photo-1522337780730-586987a4c5cd?q=80&w=300'}
                    alt={product.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1522337780730-586987a4c5cd?q=80&w=300';
                    }}
                  />
                  {product.brand && <span className="card-brand-tag">{product.brand}</span>}
                </div>
                <div className="card-details">
                  <h3 className="product-title" title={product.name}>{product.name}</h3>
                  <p className="product-category">{product.product_type?.replace('_', ' ')}</p>
                  <div className="card-footer">
                    <span className="product-price">
                      {product.price_sign || '$'}{product.price ? parseFloat(product.price).toFixed(2) : '12.50'}
                    </span>
                    <button className="buy-action-btn">View Product</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Conditional Empty States Handling */}
          {filteredProducts.length === 0 && (
            <div className="empty-state">
              <p>No products match your specified search options.</p>
            </div>
          )}

          {/* Clean Pagination Navigation Footers */}
          {totalPages > 1 && (
            <div className="pagination-container">
              <button
                className="pag-btn"
                onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
              >
                &laquo; Back
              </button>

              <div className="pag-numbers">
                {Array.from({ length: totalPages }, (_, idx) => idx + 1)
                  .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
                  .map((page, i, arr) => {
                    const elements = [];
                    if (i > 0 && page - arr[i - 1] > 1) {
                      elements.push(<span key={`ellipsis-${page}`} className="pag-ellipsis">...</span>);
                    }
                    elements.push(
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`pag-num-btn ${currentPage === page ? 'active' : ''}`}
                      >
                        {page}
                      </button>
                    );
                    return elements;
                  })}
              </div>

              <button
                className="pag-btn"
                onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next &raquo;
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default index;