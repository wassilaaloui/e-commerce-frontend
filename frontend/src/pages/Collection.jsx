import React, { useContext, useEffect, useState } from "react";
import { Search, Filter, X, ShoppingBag, Star, Heart, Eye } from "lucide-react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

// Mock data for demonstration (remove this when you have real data from context)
const mockProducts = [
  {
    _id: "1",
    name: "Premium Cotton T-Shirt",
    image: ["/api/placeholder/300/400"],
    price: 29.99,
    rating: 4.5,
    bestseller: true,
    category: "Men",
    subCategory: "Topwear"
  },
  {
    _id: "2", 
    name: "Designer Jeans",
    image: ["/api/placeholder/300/400"],
    price: 79.99,
    rating: 4.2,
    bestseller: false,
    category: "Women",
    subCategory: "Bottomwear"
  },
  {
    _id: "3",
    name: "Winter Jacket",
    image: ["/api/placeholder/300/400"], 
    price: 129.99,
    rating: 4.8,
    bestseller: true,
    category: "Kids",
    subCategory: "Winterwear"
  }
];

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relevant");
  const [searchTerm, setSearchTerm] = useState("");

  // Use mock data if products from context is not available
  const productsList = products && products.length > 0 ? products : mockProducts;

  const toggleCategory = (value) => {
    if (category.includes(value)) {
      setCategory((prev) => prev.filter((item) => item !== value));
    } else {
      setCategory((prev) => [...prev, value]);
    }
  };

  const toggleSubCategory = (value) => {
    if (subCategory.includes(value)) {
      setSubCategory((prev) => prev.filter((item) => item !== value));
    } else {
      setSubCategory((prev) => [...prev, value]);
    }
  };

  const applyFilter = () => {
    let productsCopy = productsList.slice();

    if (searchTerm) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category)
      );
    }
    
    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(item.subCategory)
      );
    }

    setFilterProducts(productsCopy);
  };

  const sortProduct = () => {
    let fpCopy = filterProducts.slice();

    switch (sortType) {
      case "low-high":
        setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
        break;
      case "high-low":
        setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
        break;
      case "rating":
        setFilterProducts(fpCopy.sort((a, b) => b.rating - a.rating));
        break;
      default:
        applyFilter();
        break;
    }
  };

  const clearFilters = () => {
    setCategory([]);
    setSubCategory([]);
    setSearchTerm("");
  };

  useEffect(() => {
    setFilterProducts(productsList);
  }, [productsList]);

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, searchTerm, productsList]);

  useEffect(() => {
    sortProduct();
  }, [sortType]);

  return (
    <div 
      className="min-h-screen relative"
      style={{
        background: `
          radial-gradient(circle at 20% 80%, rgba(222, 209, 195, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(240, 228, 215, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(235, 221, 208, 0.2) 0%, transparent 50%),
          linear-gradient(135deg, #F5F1EB 0%, #E8DDD4 100%)
        `
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-amber-200 to-yellow-100 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-stone-200 to-neutral-100 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute bottom-20 left-1/3 w-28 h-28 bg-gradient-to-r from-orange-100 to-amber-50 rounded-full opacity-30 animate-pulse"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-stone-800 via-amber-900 to-stone-700 bg-clip-text text-transparent mb-6 leading-tight">
            FASHION
            <br />
            <span className="bg-gradient-to-r from-amber-700 via-orange-800 to-yellow-800 bg-clip-text text-transparent">
              COLLECTIONS
            </span>
          </h1>
          <p className="text-stone-700/80 text-xl max-w-2xl mx-auto leading-relaxed">
            Discover our curated selection of premium fashion pieces that define modern style and comfort
          </p>
        </div>

        {/* Search and Controls */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Search Bar */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-500" size={20} />
              <input
                type="text"
                placeholder="Search for products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-stone-100/60 backdrop-blur-sm border border-stone-300/50 rounded-2xl text-stone-800 placeholder-stone-600/70 focus:outline-none focus:border-stone-400/70 focus:bg-stone-100/80 transition-all duration-300"
              />
            </div>
          </div>

          {/* Sort Dropdown */}
          <div className="lg:w-auto">
            <select
              value={sortType}
              onChange={(e) => setSortType(e.target.value)}
              className="w-full lg:w-auto px-6 py-4 bg-stone-100/60 backdrop-blur-sm border border-stone-300/50 rounded-2xl text-stone-800 focus:outline-none focus:border-stone-400/70 focus:bg-stone-100/80 transition-all duration-300"
            >
              <option value="relevant" className="text-stone-800">Sort by: Relevant</option>
              <option value="low-high" className="text-stone-800">Price: Low to High</option>
              <option value="high-low" className="text-stone-800">Price: High to Low</option>
              <option value="rating" className="text-stone-800">Rating: High to Low</option>
            </select>
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="lg:hidden flex items-center gap-2 px-6 py-4 bg-stone-100/60 backdrop-blur-sm border border-stone-300/50 rounded-2xl text-stone-800 hover:bg-stone-100/80 transition-all duration-300"
          >
            <Filter size={20} />
            Filters
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <div className={`lg:w-80 ${showFilter ? 'block' : 'hidden'} lg:block`}>
            <div className="bg-stone-50/70 backdrop-blur-sm rounded-3xl p-8 border border-stone-200/60">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-stone-800">Filters</h2>
                <button
                  onClick={() => setShowFilter(false)}
                  className="lg:hidden text-stone-600 hover:text-stone-800 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-stone-800 mb-4">Categories</h3>
                <div className="space-y-3">
                  {["Men", "Women", "Kids"].map((cat) => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={category.includes(cat)}
                        onChange={() => toggleCategory(cat)}
                        className="w-5 h-5 rounded border-2 border-stone-300/50 bg-transparent checked:bg-gradient-to-r checked:from-amber-600 checked:to-orange-600 focus:outline-none transition-all duration-300"
                      />
                      <span className="text-stone-700/90 group-hover:text-stone-800 transition-colors duration-300 font-medium">
                        {cat}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sub Category Filter */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-stone-800 mb-4">Types</h3>
                <div className="space-y-3">
                  {["Topwear", "Bottomwear", "Winterwear"].map((subCat) => (
                    <label key={subCat} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={subCategory.includes(subCat)}
                        onChange={() => toggleSubCategory(subCat)}
                        className="w-5 h-5 rounded border-2 border-stone-300/50 bg-transparent checked:bg-gradient-to-r checked:from-yellow-700 checked:to-amber-700 focus:outline-none transition-all duration-300"
                      />
                      <span className="text-stone-700/90 group-hover:text-stone-800 transition-colors duration-300 font-medium">
                        {subCat}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={clearFilters}
                className="w-full py-3 bg-gradient-to-r from-orange-400 to-amber-500 text-white font-semibold rounded-2xl hover:from-orange-500 hover:to-amber-600 transition-all duration-300 transform hover:scale-105"
              >
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <p className="text-stone-700/80 text-lg">
                Showing {filterProducts.length} products
              </p>
            </div>

            {filterProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-32 h-32 bg-stone-100/60 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search size={48} className="text-stone-500/70" />
                </div>
                <h3 className="text-2xl font-bold text-stone-800 mb-2">No products found</h3>
                <p className="text-stone-600/70">Try adjusting your filters or search terms</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filterProducts.map((product) => (
                  <ProductItem
                    key={product._id}
                    id={product._id}
                    name={product.name}
                    image={product.image}
                    price={product.price}
                    rating={product.rating}
                    bestseller={product.bestseller}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collection;