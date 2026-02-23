import React, { useState, useEffect } from 'react';
import {
  Activity,
  Package,
  Layers,
  FileText,
  Search,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getHealth, getTestInfo, getProducts, getCategories, getBlogPosts } from './api';

const App = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [health, setHealth] = useState(null);
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const [healthRes, testRes, prodRes, catRes, blogRes] = await Promise.all([
        getHealth(),
        getTestInfo(),
        getProducts(),
        getCategories(),
        getBlogPosts()
      ]);
      setHealth(healthRes.data);
      setStats(testRes.data.data);
      setProducts(prodRes.data.results || prodRes.data);
      setCategories(catRes.data.results || catRes.data);
      setPosts(blogRes.data.results || blogRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = Array.isArray(products) ? products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  ) : [];

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold gradient-text">Modern Django App</h1>
          <p className="text-slate-400 mt-2">Separate Frontend & Backend Architecture</p>
        </div>

        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full glass ${health?.status === 'healthy' ? 'text-emerald-400' : 'text-rose-400'}`}>
            {health?.status === 'healthy' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span className="text-sm font-medium">Backend: {health?.status || 'Unknown'}</span>
          </div>
          <button
            onClick={fetchInitialData}
            className="p-2 rounded-full glass hover:bg-white/10 transition-colors"
          >
            <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <StatCard icon={<Package className="text-sky-400" />} label="Products" value={stats?.products_count || 0} />
          <StatCard icon={<Layers className="text-indigo-400" />} label="Categories" value={stats?.categories_count || 0} />
          <StatCard icon={<FileText className="text-emerald-400" />} label="Blog Posts" value={stats?.blog_posts_count || 0} />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 p-1 glass w-fit rounded-xl">
          <TabButton active={activeTab === 'products'} onClick={() => setActiveTab('products')} label="Products" icon={<ShoppingBag size={18} />} />
          <TabButton active={activeTab === 'categories'} onClick={() => setActiveTab('categories')} label="Categories" icon={<Layers size={18} />} />
          <TabButton active={activeTab === 'blog'} onClick={() => setActiveTab('blog')} label="Blog" icon={<FileText size={18} />} />
        </div>

        {/* Content */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'products' && (
                <div className="space-y-6">
                  <div className="relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input
                      type="text"
                      placeholder="Search products..."
                      className="w-full pl-10 pr-4 py-2 rounded-lg glass border-none focus:ring-2 ring-sky-500 outline-none"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'categories' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {categories.map(category => (
                    <CategoryCard key={category.id} category={category} />
                  ))}
                </div>
              )}

              {activeTab === 'blog' && (
                <div className="space-y-6">
                  {posts.map(post => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ icon, label, value }) => (
  <div className="glass p-6 rounded-2xl flex items-center gap-4">
    <div className="p-3 bg-white/5 rounded-xl">{icon}</div>
    <div>
      <p className="text-slate-400 text-sm">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
);

const TabButton = ({ active, onClick, label, icon }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all duration-300 ${active ? 'bg-sky-500/20 text-sky-400' : 'hover:bg-white/5 text-slate-400'
      }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

const ProductCard = ({ product }) => (
  <div className="glass overflow-hidden group hover:border-sky-500/50 transition-all duration-500">
    <div className="p-6">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-semibold px-2 py-1 rounded bg-sky-500/10 text-sky-400 uppercase tracking-wider">
          {product.category_name}
        </span>
        <p className="text-xl font-bold text-white">${product.price}</p>
      </div>
      <h3 className="text-lg font-bold mb-2 group-hover:text-sky-400 transition-colors uppercase tracking-tight">{product.name}</h3>
      <p className="text-slate-400 text-sm line-clamp-2 mb-6">{product.description}</p>
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <span className="text-xs text-slate-500">Stock: {product.stock_quantity}</span>
        <button className="text-sky-400 hover:text-sky-300 flex items-center gap-1 text-sm font-medium">
          Details <ExternalLink size={14} />
        </button>
      </div>
    </div>
  </div>
);

const CategoryCard = ({ category }) => (
  <div className="glass p-6 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group">
    <h3 className="text-lg font-bold mb-2 group-hover:text-indigo-400 transition-colors">{category.name}</h3>
    <p className="text-slate-400 text-sm mb-4 line-clamp-2">{category.description}</p>
    <div className="flex items-center gap-2 text-xs text-indigo-400 font-semibold bg-indigo-500/10 w-fit px-2 py-1 rounded">
      {category.products_count} Products
    </div>
  </div>
);

const BlogCard = ({ post }) => (
  <div className="glass p-8 hover:bg-white/10 transition-colors relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-8 opacity-5 -rotate-12 group-hover:rotate-0 transition-transform duration-500">
      <FileText size={80} />
    </div>
    <div className="relative z-10">
      <div className="flex items-center gap-3 text-xs text-emerald-400 mb-4 font-semibold uppercase tracking-widest">
        <span>{post.author_name}</span>
        <span className="w-1 h-1 rounded-full bg-emerald-500/50"></span>
        <span>{post.category_name}</span>
      </div>
      <h3 className="text-2xl font-bold mb-3 group-hover:text-emerald-400 transition-colors">{post.title}</h3>
      <p className="text-slate-400 leading-relaxed mb-6 max-w-2xl">{post.content}</p>
      <button className="px-6 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all text-sm font-bold">
        Read Article
      </button>
    </div>
  </div>
);

export default App;
