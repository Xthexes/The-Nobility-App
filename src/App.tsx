import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { 
  ShoppingBag, 
  User, 
  Plus, 
  Trash2, 
  LogOut, 
  ChevronRight, 
  Search, 
  ShoppingCart,
  Image as ImageIcon,
  Camera,
  CreditCard,
  CheckCircle2,
  Package,
  ArrowLeft,
  Star,
  X,
  Users,
  ShieldCheck,
  Crown,
  Menu,
  Copy,
  Building2,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utility ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

interface UserData {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'user';
  profile_picture?: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface Order {
  id: number;
  user_id: number;
  total_amount: number;
  status: string;
  created_at: string;
}

interface Review {
  id: number;
  product_id: number;
  user_id: number;
  user_name: string;
  profile_picture?: string;
  rating: number;
  comment: string;
  created_at: string;
}

// --- Context ---
const AuthContext = createContext<{
  user: UserData | null;
  login: (u: UserData) => void;
  logout: () => void;
  updateUser: (u: UserData) => void;
}>({
  user: null,
  login: () => {},
  logout: () => {},
  updateUser: () => {},
});

const CartContext = createContext<{
  cart: CartItem[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  total: number;
}>({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  total: 0,
});

const SearchContext = createContext<{
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}>({
  searchQuery: '',
  setSearchQuery: () => {},
});

// --- Components ---

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const { searchQuery, setSearchQuery } = useContext(SearchContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-dark-royal-green/95 backdrop-blur-2xl border-b border-luxury-gold/20 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="text-xl sm:text-2xl font-serif font-bold tracking-[0.2em] flex items-center gap-2 sm:gap-3 shrink-0">
          <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-luxury-gold" />
          <span className="gold-text text-sm sm:text-2xl">THE NOBILITY</span>
        </Link>

        {/* Search Bar - Desktop */}
        <div className="hidden lg:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-gold/50" />
            <input 
              type="text"
              placeholder="Search our collection..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-2.5 bg-luxury-black/20 border border-luxury-gold/10 rounded-full text-sm text-luxury-cream focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold transition-all outline-none placeholder:text-luxury-gold/30"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-4">
          {/* Mobile Search Toggle */}
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="lg:hidden p-2 text-luxury-gold hover:bg-luxury-gold/10 rounded-full transition-all"
          >
            <Search className="w-5 h-5" />
          </button>

          <div className="hidden md:flex items-center gap-6 mr-2">
            <Link to="/" className="text-[10px] uppercase tracking-widest font-bold text-luxury-cream/70 hover:text-luxury-gold transition-colors">Collection</Link>
            {user?.role === 'admin' && (
              <Link to="/admin" className="text-[10px] uppercase tracking-widest font-bold text-luxury-cream/70 hover:text-luxury-gold transition-colors">Mansion</Link>
            )}
          </div>
          
          <div className="hidden md:block h-4 w-px bg-luxury-gold/20 mr-2" />

          <Link to="/cart" className="relative p-2 hover:bg-luxury-gold/10 rounded-full transition-colors text-luxury-gold">
            <ShoppingCart className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-luxury-gold text-white text-[8px] sm:text-[10px] w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center font-bold shadow-lg border border-royal-green">
                {cart.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-1 sm:gap-3">
              <Link to="/profile" className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-luxury-gold/30 hover:border-luxury-gold transition-all">
                {user.profile_picture ? (
                  <img src={user.profile_picture} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full bg-luxury-black/40 flex items-center justify-center">
                    <User className="w-4 h-4 text-luxury-gold" />
                  </div>
                )}
              </Link>
              <button onClick={() => { logout(); navigate('/'); }} className="hidden xs:block p-2 hover:bg-red-500/10 text-luxury-cream/40 hover:text-red-400 rounded-full transition-all">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold bg-luxury-gold text-white px-3 sm:px-6 py-2 sm:py-3 rounded-full hover:bg-white hover:text-luxury-black transition-all shadow-xl shadow-black/20">
              Enter
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-luxury-gold hover:bg-luxury-gold/10 rounded-full transition-all"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar Expansion */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden px-4 pb-4"
          >
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-gold/50" />
              <input 
                autoFocus
                type="text"
                placeholder="Search collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-3 bg-luxury-black/40 border border-luxury-gold/20 rounded-xl text-sm text-luxury-cream outline-none focus:border-luxury-gold transition-all"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] lg:hidden bg-dark-royal-green"
          >
            <div className="flex flex-col h-full p-8">
              <div className="flex justify-between items-center mb-12">
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif font-bold tracking-[0.2em] flex items-center gap-3">
                  <Crown className="w-6 h-6 text-luxury-gold" />
                  <span className="gold-text">THE NOBILITY</span>
                </Link>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 text-luxury-gold hover:bg-luxury-gold/10 rounded-full transition-all">
                  <X className="w-8 h-8" />
                </button>
              </div>

              <div className="mb-12">
                <div className="relative w-full">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-gold/50" />
                  <input 
                    type="text"
                    placeholder="Search collection..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-6 py-4 bg-luxury-black/40 border border-luxury-gold/20 rounded-2xl text-sm text-luxury-cream outline-none focus:border-luxury-gold transition-all"
                  />
                </div>
              </div>

              <div className="space-y-8">
                <Link 
                  to="/" 
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-3xl font-serif text-luxury-cream hover:text-luxury-gold transition-all"
                >
                  Collection
                </Link>
                {user?.role === 'admin' && (
                  <Link 
                    to="/admin" 
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-3xl font-serif text-luxury-cream hover:text-luxury-gold transition-all"
                  >
                    Mansion Dashboard
                  </Link>
                )}
                <Link 
                  to="/profile" 
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-3xl font-serif text-luxury-cream hover:text-luxury-gold transition-all"
                >
                  Member Profile
                </Link>
                <Link 
                  to="/cart" 
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-3xl font-serif text-luxury-cream hover:text-luxury-gold transition-all"
                >
                  Acquisition Bag
                </Link>
              </div>

              <div className="mt-auto pt-12 border-t border-luxury-gold/10">
                {user ? (
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-luxury-gold/30">
                        {user.profile_picture ? (
                          <img src={user.profile_picture} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="w-full h-full bg-luxury-black/40 flex items-center justify-center">
                            <User className="w-6 h-6 text-luxury-gold" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-luxury-cream font-serif text-lg">{user.name}</p>
                        <p className="text-luxury-gold/50 text-[10px] uppercase tracking-widest">Member</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => { logout(); setIsMenuOpen(false); navigate('/'); }}
                      className="w-full py-4 rounded-xl bg-red-500/10 text-red-400 font-bold text-xs uppercase tracking-widest hover:bg-red-500/20 transition-all"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link 
                    to="/login" 
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full py-5 rounded-2xl bg-luxury-gold text-white text-center font-bold text-xs uppercase tracking-widest shadow-2xl"
                  >
                    Enter the Mansion
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ProductCard = ({ product }: { product: Product; key?: React.Key }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, y: -10 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div 
        onClick={() => navigate(`/product/${product.id}`)}
        className="aspect-[3/4] rounded-2xl overflow-hidden bg-luxury-black/20 border border-luxury-gold/20 relative cursor-pointer shadow-lg group-hover:shadow-luxury-gold/20 transition-all duration-500"
      >
        <img 
          src={product.image || 'https://picsum.photos/seed/product/400/600'} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-royal-green/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-full bg-luxury-gold text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest shadow-2xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 hover:bg-white hover:text-luxury-black"
          >
            Add to Bag
          </button>
        </div>
      </div>
      <div className="mt-6 flex justify-between items-start px-2">
        <div onClick={() => navigate(`/product/${product.id}`)} className="cursor-pointer">
          <h3 className="text-lg font-serif font-medium text-luxury-cream group-hover:text-luxury-gold transition-colors">{product.name}</h3>
          <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-gold/60 mt-1 font-bold">{product.category}</p>
        </div>
        <p className="text-lg font-serif font-bold text-luxury-gold">${product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
};

// --- Pages ---

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const { searchQuery } = useContext(SearchContext);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  
  const filteredProducts = products.filter(p => {
    const matchesCategory = category === 'All' || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
      <header className="mb-16 sm:mb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block mb-4 sm:mb-6"
        >
          <span className="text-[8px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em] font-bold text-luxury-gold">Exquisite Selection</span>
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl sm:text-8xl font-serif font-light tracking-tight mb-8 sm:mb-12"
        >
          The <span className="italic font-normal gold-text">Nobility</span> Collection
        </motion.h1>
        <div className="flex justify-center gap-6 sm:gap-10 overflow-x-auto pb-8 no-scrollbar px-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "px-2 sm:px-4 py-2 text-[8px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] font-bold transition-all border-b-2 whitespace-nowrap",
                category === cat 
                  ? "border-luxury-gold text-luxury-gold" 
                  : "border-transparent text-luxury-cream/30 hover:text-luxury-cream"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 sm:gap-x-10 gap-y-16 sm:gap-y-20">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[3/4] rounded-2xl bg-luxury-black/20 border border-luxury-gold/10 relative overflow-hidden shadow-sm">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div className="space-y-3 w-2/3">
                  <div className="h-4 sm:h-5 bg-luxury-gold/10 rounded-md w-full" />
                  <div className="h-2 sm:h-3 bg-luxury-gold/5 rounded-md w-1/2" />
                </div>
                <div className="h-4 sm:h-5 bg-luxury-gold/10 rounded-md w-1/4" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 sm:gap-x-10 gap-y-16 sm:gap-y-20">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`/api/products/${id}`).then(res => res.json()).then(setProduct);
    fetch(`/api/reviews/${id}`).then(res => res.json()).then(setReviews);
  }, [id]);

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setSubmitting(true);
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product_id: id, user_id: user.id, rating, comment })
    });
    if (res.ok) {
      setComment('');
      setRating(5);
      fetch(`/api/reviews/${id}`).then(res => res.json()).then(setReviews);
    }
    setSubmitting(false);
  };

  if (!product) return <div className="min-h-screen flex items-center justify-center font-serif text-2xl italic text-luxury-gold animate-pulse bg-royal-green">Preparing your selection...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
      <button onClick={() => navigate(-1)} className="flex items-center gap-3 text-[8px] sm:text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-cream/30 hover:text-luxury-gold mb-8 sm:mb-12 transition-all group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Collection
      </button>

      <div className="grid lg:grid-cols-2 gap-12 sm:gap-20 mb-20 sm:mb-32">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="aspect-[3/4] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-luxury-black/20 shadow-2xl border border-luxury-gold/10"
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" referrerPolicy="no-referrer" />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.4em] sm:tracking-[0.5em] text-luxury-gold mb-4">The Collection / {product.category}</p>
          <h1 className="text-4xl sm:text-7xl font-serif font-light mb-4 sm:mb-6 tracking-tight text-luxury-cream">{product.name}</h1>
          <p className="text-2xl sm:text-3xl font-serif font-bold mb-8 sm:mb-10 text-luxury-gold">${product.price.toFixed(2)}</p>
          <div className="w-12 h-0.5 bg-luxury-gold/30 mb-8 sm:mb-10" />
          <p className="text-luxury-cream/60 leading-[1.8] sm:leading-[2] text-base sm:text-lg mb-8 sm:mb-12 font-light italic">"{product.description}"</p>
          <button 
            onClick={() => addToCart(product)}
            className="w-full md:w-80 bg-luxury-gold text-white py-5 sm:py-6 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-luxury-black transition-all shadow-2xl shadow-black/40 transform hover:-translate-y-1"
          >
            Acquire Piece
          </button>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-6 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-luxury-cream">Member Testimonials</h2>
          <div className="flex-1 h-px bg-luxury-gold/10" />
        </div>
        
        {user ? (
          <form onSubmit={handleReview} className="bg-luxury-black/30 backdrop-blur-xl p-8 sm:p-12 rounded-[2rem] sm:rounded-[2.5rem] mb-16 sm:mb-20 shadow-2xl border border-luxury-gold/10">
            <h3 className="font-serif text-xl sm:text-2xl mb-6 sm:mb-8 text-luxury-cream">Share Your Experience</h3>
            <div className="flex gap-2 sm:gap-3 mb-6 sm:mb-8">
              {[1, 2, 3, 4, 5].map(s => (
                <button 
                  key={s} 
                  type="button" 
                  onClick={() => setRating(s)}
                  className={cn("p-1 transition-all transform hover:scale-110", rating >= s ? "text-luxury-gold" : "text-luxury-cream/10")}
                >
                  <Star className="w-6 h-6 sm:w-8 sm:h-8 fill-current" />
                </button>
              ))}
            </div>
            <textarea 
              required
              placeholder="Describe the craftsmanship and feel..."
              className="w-full p-6 sm:p-8 rounded-2xl bg-luxury-black/20 border border-luxury-gold/10 text-luxury-cream focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/40 transition-all mb-6 sm:mb-8 h-32 sm:h-40 resize-none text-base sm:text-lg font-light italic outline-none placeholder:text-luxury-gold/20"
              value={comment}
              onChange={e => setComment(e.target.value)}
            />
            <button 
              disabled={submitting}
              className="w-full sm:w-auto bg-luxury-gold text-white px-12 py-4 rounded-xl font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-white hover:text-luxury-black transition-all disabled:opacity-50 shadow-xl"
            >
              {submitting ? 'Submitting...' : 'Post Testimonial'}
            </button>
          </form>
        ) : (
          <div className="bg-luxury-black/20 p-8 sm:p-12 rounded-[2rem] sm:rounded-[2.5rem] mb-16 sm:mb-20 text-center border border-luxury-gold/10 shadow-xl">
            <p className="text-luxury-gold/40 text-[10px] uppercase tracking-widest mb-4 sm:mb-6">Exclusive to Members</p>
            <Link to="/login" className="text-luxury-cream font-serif text-lg sm:text-xl underline decoration-luxury-gold underline-offset-8 hover:text-luxury-gold transition-colors">Sign in to the Mansion</Link>
          </div>
        )}

        <div className="space-y-12">
          {reviews.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-luxury-gold/10 rounded-[2.5rem] bg-luxury-black/10">
              <p className="text-luxury-cream/30 font-serif text-xl italic">No testimonials yet. Be the first to grace this piece.</p>
            </div>
          ) : (
            reviews.map(review => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                key={review.id} 
                className="bg-luxury-black/30 backdrop-blur-xl p-8 sm:p-10 rounded-[2rem] shadow-2xl border border-luxury-gold/5"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-luxury-gold/20 shrink-0">
                      {review.profile_picture ? (
                        <img src={review.profile_picture} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-luxury-black/40">
                          <User className="w-6 h-6 text-luxury-gold/40" />
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="font-serif font-bold text-lg text-luxury-cream">{review.user_name}</p>
                      <p className="text-[10px] text-luxury-gold uppercase tracking-widest font-bold">
                        {new Date(review.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} className={cn("w-4 h-4 fill-current", review.rating >= s ? "text-luxury-gold" : "text-luxury-cream/10")} />
                    ))}
                  </div>
                </div>
                <p className="text-base sm:text-lg text-luxury-cream/70 leading-relaxed font-light italic">"{review.comment}"</p>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const Admin = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState<Product[]>([]);
  const [users, setUsers] = useState<UserData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'users'>('products');
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', image: '', category: '' });
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetch('/api/products').then(res => res.json()).then(setProducts);
    fetch('/api/admin/users').then(res => res.json()).then(setUsers);
  }, [user]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newProduct, price: parseFloat(newProduct.price) })
    });
    if (res.ok) {
      const added = await res.json();
      setProducts([...products, added]);
      setShowAdd(false);
      setNewProduct({ name: '', description: '', price: '', image: '', category: '' });
    }
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    setProducts(products.filter(p => p.id !== id));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct({ ...newProduct, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredProducts = products.filter(p => {
    const search = searchTerm.toLowerCase();
    return (
      p.name.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search) ||
      p.price.toString().includes(search)
    );
  });

  const filteredUsers = users.filter(u => {
    const search = searchTerm.toLowerCase();
    return (
      u.name.toLowerCase().includes(search) ||
      u.email.toLowerCase().includes(search)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12 sm:mb-16">
        <div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-2 text-luxury-cream">The Mansion Dashboard</h1>
          <div className="flex items-center gap-4">
            <p className="text-luxury-gold/60 text-[10px] uppercase tracking-widest font-bold">Administrative Control</p>
            <div className="w-1 h-1 rounded-full bg-luxury-gold/20" />
            <Link to="/" className="text-luxury-gold/60 text-[10px] uppercase tracking-widest font-bold hover:text-luxury-gold transition-colors flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" /> Back to Collection
            </Link>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-gold/30" />
            <input 
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-3 bg-luxury-black/30 border border-luxury-gold/10 rounded-xl text-sm focus:ring-1 focus:ring-luxury-gold outline-none shadow-2xl text-luxury-cream placeholder:text-luxury-gold/20"
            />
          </div>
          {activeTab === 'products' && (
            <button 
              onClick={() => setShowAdd(true)}
              className="w-full sm:w-auto bg-luxury-gold text-white px-8 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-white hover:text-luxury-black transition-all whitespace-nowrap shadow-2xl font-bold text-[10px] uppercase tracking-widest"
            >
              <Plus className="w-4 h-4" /> New Item
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-8 mb-8 border-b border-luxury-gold/20 overflow-x-auto no-scrollbar">
        <button 
          onClick={() => { setActiveTab('products'); setSearchTerm(''); }}
          className={cn(
            "pb-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all border-b-2 whitespace-nowrap",
            activeTab === 'products' ? "border-luxury-gold text-luxury-gold" : "border-transparent text-luxury-gold/50 hover:text-luxury-gold"
          )}
        >
          Inventory
        </button>
        <button 
          onClick={() => { setActiveTab('users'); setSearchTerm(''); }}
          className={cn(
            "pb-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all border-b-2 whitespace-nowrap",
            activeTab === 'users' ? "border-luxury-gold text-luxury-gold" : "border-transparent text-luxury-gold/50 hover:text-luxury-gold"
          )}
        >
          The Nobility (Users)
        </button>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-luxury-gold/20 shadow-2xl bg-luxury-black/20 backdrop-blur-xl">
        {activeTab === 'products' ? (
          filteredProducts.length > 0 ? (
            <table className="w-full text-left min-w-[800px]">
              <thead className="bg-luxury-black/40 text-[10px] uppercase tracking-widest text-luxury-gold/60">
                <tr>
                  <th className="px-8 py-6 font-bold">Product</th>
                  <th className="px-8 py-6 font-bold">Category</th>
                  <th className="px-8 py-6 font-bold">Price</th>
                  <th className="px-8 py-6 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-luxury-gold/10">
                {filteredProducts.map(p => (
                  <tr key={p.id} className="hover:bg-luxury-gold/5 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-luxury-black/40 border border-luxury-gold/20 shrink-0">
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                        </div>
                        <span className="font-serif font-bold text-lg text-luxury-cream">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/60">{p.category}</span>
                    </td>
                    <td className="px-8 py-6 font-serif font-bold text-luxury-gold text-lg">${p.price.toFixed(2)}</td>
                    <td className="px-8 py-6 text-right">
                      <button onClick={() => handleDelete(p.id)} className="p-3 text-red-400/60 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-all">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-24 text-center">
              <Search className="w-12 h-12 text-luxury-gold/10 mx-auto mb-4" />
              <p className="text-luxury-cream/40 font-serif italic">No treasures found matching your search.</p>
            </div>
          )
        ) : (
          filteredUsers.length > 0 ? (
            <table className="w-full text-left min-w-[800px]">
              <thead className="bg-luxury-black/40 text-[10px] uppercase tracking-widest text-luxury-gold/60">
                <tr>
                  <th className="px-8 py-6 font-bold">Member</th>
                  <th className="px-8 py-6 font-bold">Email</th>
                  <th className="px-8 py-6 font-bold">Status</th>
                  <th className="px-8 py-6 font-bold text-right">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-luxury-gold/10">
                {filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-luxury-gold/5 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-luxury-gold/30 shrink-0">
                          {u.profile_picture ? (
                            <img src={u.profile_picture} alt={u.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            <div className="w-full h-full bg-luxury-black/40 flex items-center justify-center">
                              <User className="w-5 h-5 text-luxury-gold/60" />
                            </div>
                          )}
                        </div>
                        <span className="font-serif font-bold text-lg text-luxury-cream">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm text-luxury-cream/80">{u.email}</td>
                    <td className="px-8 py-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] uppercase tracking-widest font-bold border border-emerald-500/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Active
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <span className={cn(
                        "text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-lg",
                        u.role === 'admin' ? "bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20" : "bg-luxury-black/40 text-luxury-gold/60 border border-luxury-gold/10"
                      )}>
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-24 text-center">
              <Users className="w-12 h-12 text-luxury-gold/10 mx-auto mb-4" />
              <p className="text-luxury-cream/40 font-serif italic">No members found matching your search.</p>
            </div>
          )
        )}
      </div>

      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-luxury-black/80 backdrop-blur-xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-luxury-black/60 backdrop-blur-2xl rounded-[2.5rem] p-8 sm:p-10 w-full max-w-lg shadow-2xl border border-luxury-gold/20"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-luxury-cream">Curate New Item</h2>
                <button onClick={() => setShowAdd(false)} className="p-2 hover:bg-luxury-gold/10 rounded-full transition-colors text-luxury-gold">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form onSubmit={handleAdd} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Item Name</label>
                  <input 
                    required
                    className="w-full px-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none text-luxury-cream"
                    value={newProduct.name}
                    onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Value ($)</label>
                    <input 
                      required
                      type="number"
                      step="0.01"
                      className="w-full px-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none text-luxury-cream"
                      value={newProduct.price}
                      onChange={e => setNewProduct({ ...newProduct, price: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Category</label>
                    <input 
                      required
                      className="w-full px-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none text-luxury-cream"
                      value={newProduct.category}
                      onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Story (Description)</label>
                  <textarea 
                    required
                    className="w-full px-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none h-32 resize-none text-luxury-cream"
                    value={newProduct.description}
                    onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Visual Representation</label>
                  <div className="relative group">
                    {!newProduct.image && (
                      <input 
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                      />
                    )}
                    <div className="w-full h-48 rounded-2xl bg-luxury-black/40 border-2 border-dashed border-luxury-gold/20 flex flex-col items-center justify-center group-hover:bg-luxury-gold/5 transition-all overflow-hidden relative">
                      {newProduct.image ? (
                        <>
                          <img src={newProduct.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <button 
                            type="button"
                            onClick={() => setNewProduct({ ...newProduct, image: '' })}
                            className="absolute top-4 right-4 p-2 bg-luxury-black text-white rounded-full hover:bg-luxury-gold transition-all shadow-xl z-20"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <ImageIcon className="w-10 h-10 text-luxury-gold/30" />
                          <span className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/20 mt-4">Upload Masterpiece</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button 
                    type="submit"
                    className="flex-[2] bg-luxury-gold text-white px-8 py-5 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-luxury-black transition-all shadow-2xl"
                  >
                    Curate Item
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowAdd(false)}
                    className="flex-1 bg-luxury-black/40 text-luxury-cream px-8 py-5 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-widest hover:bg-luxury-gold/10 transition-all border border-luxury-gold/10"
                  >
                    Discard
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [pic, setPic] = useState(user?.profile_picture || '');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    const res = await fetch(`/api/users/${user.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, profile_picture: pic })
    });
    if (res.ok) {
      const updated = await res.json();
      updateUser(updated);
    }
    setSaving(false);
  };

  const handlePicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPic(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12 sm:py-24">
      <div className="bg-luxury-black/30 backdrop-blur-2xl rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-12 border border-luxury-gold/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 luxury-gradient" />
        <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-8 sm:mb-12 text-center text-luxury-cream">Your Sanctuary</h1>
        
        <div className="flex flex-col items-center mb-8 sm:mb-12">
          <div className="relative group">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-luxury-black/40 shadow-2xl bg-luxury-black/20">
              {pic ? (
                <img src={pic} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-12 h-12 sm:w-16 sm:h-16 text-luxury-gold/30" />
                </div>
              )}
            </div>
            <label className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 p-2 sm:p-3 bg-luxury-gold text-white rounded-full cursor-pointer shadow-xl hover:bg-white hover:text-luxury-black transition-all transform hover:scale-110 border border-white/20">
              <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
              <input type="file" accept="image/*" className="hidden" onChange={handlePicChange} />
            </label>
          </div>
          <p className="text-[8px] sm:text-[10px] font-bold text-luxury-gold uppercase mt-4 sm:mt-6 tracking-[0.3em]">Member Portrait</p>
        </div>

        <div className="space-y-6 sm:space-y-8">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/60">Full Name</label>
            <input 
              className="w-full px-5 sm:px-6 py-3 sm:py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/20 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none font-serif text-base sm:text-lg text-luxury-cream"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2 opacity-80">
            <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/60">Email Address</label>
            <input 
              disabled
              className="w-full px-5 sm:px-6 py-3 sm:py-4 rounded-2xl bg-luxury-black/20 border border-luxury-gold/10 outline-none font-serif text-base sm:text-lg text-luxury-cream/60"
              value={user?.email || ''}
            />
          </div>
          <button 
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-luxury-gold text-white py-4 sm:py-5 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-luxury-black transition-all disabled:opacity-50 shadow-2xl"
          >
            {saving ? 'Refining...' : 'Update Sanctuary'}
          </button>

          <div className="flex items-center gap-4 py-2 sm:py-4">
            <div className="flex-1 h-px bg-luxury-gold/20" />
            <span className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Legacy</span>
            <div className="flex-1 h-px bg-luxury-gold/20" />
          </div>

          <button 
            onClick={() => navigate('/orders')}
            className="w-full bg-luxury-black/40 text-luxury-cream py-4 sm:py-5 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] hover:bg-luxury-gold hover:text-white transition-all flex items-center justify-center gap-3 border border-luxury-gold/20"
          >
            <Package className="w-4 h-4 sm:w-5 sm:h-5 text-luxury-gold" /> Acquisition History
          </button>
        </div>
      </div>
    </div>
  );
};

const OrderHistory = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetch(`/api/orders/${user.id}`)
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      });
  }, [user]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
      <div className="flex items-center justify-between mb-12 sm:mb-16">
        <div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-2 text-luxury-cream">Acquisition History</h1>
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-luxury-gold/60">Your Legacy at The Nobility</p>
        </div>
        <button onClick={() => navigate('/profile')} className="p-3 sm:p-4 bg-luxury-black/20 rounded-full border border-luxury-gold/20 hover:bg-luxury-gold/10 transition-all text-luxury-gold flex items-center gap-2 px-6">
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-[10px] uppercase tracking-widest font-bold hidden sm:inline">Back to Sanctuary</span>
        </button>
      </div>

      {loading ? (
        <div className="space-y-6">
          {[1,2,3].map(i => (
            <div key={i} className="h-32 sm:h-40 bg-luxury-black/20 rounded-[1.5rem] sm:rounded-[2rem] animate-pulse border border-luxury-gold/5" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-24 sm:py-32 bg-luxury-black/20 rounded-[2.5rem] sm:rounded-[3rem] border border-luxury-gold/10 shadow-xl">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-luxury-black/40 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8 border border-luxury-gold/10">
            <Package className="w-8 h-8 sm:w-10 sm:h-10 text-luxury-gold/20" />
          </div>
          <h2 className="text-xl sm:text-2xl font-serif italic mb-4 text-luxury-cream/60">Your collection is awaiting its first piece.</h2>
          <Link to="/" className="text-luxury-gold font-bold text-[10px] uppercase tracking-widest underline underline-offset-8">Explore the Collection</Link>
        </div>
      ) : (
        <div className="space-y-6 sm:space-y-8">
          {orders.map(order => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={order.id} 
              className="bg-luxury-black/30 backdrop-blur-xl rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 border border-luxury-gold/10 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-8 group hover:border-luxury-gold/30 transition-all"
            >
              <div className="flex items-center gap-6 sm:gap-8 w-full md:w-auto">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-luxury-black/40 flex items-center justify-center border border-luxury-gold/10 shrink-0">
                  <Crown className="w-6 h-6 sm:w-8 sm:h-8 text-luxury-gold/40" />
                </div>
                <div>
                  <p className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40 mb-1">Acquisition #{order.id}</p>
                  <p className="text-lg sm:text-xl font-serif font-bold text-luxury-cream">{new Date(order.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                </div>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-8 sm:gap-12 w-full md:w-auto">
                <div className="text-left md:text-right">
                  <p className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40 mb-1">Investment</p>
                  <p className="text-xl sm:text-2xl font-serif font-bold text-luxury-gold">${order.total_amount.toFixed(2)}</p>
                </div>
                <div className="px-4 sm:px-6 py-2 rounded-full bg-luxury-black/40 border border-luxury-gold/10">
                  <span className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold">{order.status}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

const Cart = () => {
  const { cart, removeFromCart, total, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [checkingOut, setCheckingOut] = useState(false);
  const [step, setStep] = useState<'cart' | 'checkout' | 'payment' | 'success'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer'>('card');
  const [paymentData, setPaymentData] = useState({ cardNumber: '', expiry: '', cvc: '', name: '' });
  const [shippingData, setShippingData] = useState({ address: '', city: '', country: 'United Kingdom' });
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopy = () => {
    navigator.clipboard.writeText('9082868627');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setCheckingOut(true);
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: user.id, total_amount: total })
    });
    if (res.ok) {
      setTimeout(() => {
        setStep('success');
        clearCart();
        setCheckingOut(false);
      }, 1500);
    }
  };

  if (step === 'success') {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 sm:py-32 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-luxury-black/30 backdrop-blur-2xl p-10 sm:p-16 rounded-[2.5rem] sm:rounded-[3rem] border border-luxury-gold/20 shadow-2xl"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8 sm:mb-10 border border-emerald-500/20">
            <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-400" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-4 sm:mb-6 text-luxury-cream">Acquisition Confirmed</h1>
          <p className="text-luxury-cream/60 mb-8 sm:mb-12 font-light italic leading-relaxed text-sm sm:text-base">Your selection has been curated and is being prepared for transit to your mansion. A confirmation has been dispatched to your email.</p>
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-luxury-gold text-white py-4 sm:py-5 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-luxury-black transition-all shadow-xl"
          >
            Return to Collection
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
      <div className="flex flex-col items-center mb-12 sm:mb-20">
        <h1 className="text-4xl sm:text-6xl font-serif font-bold mb-8 text-luxury-cream">Your Selection</h1>
        <div className="flex items-center gap-4 sm:gap-8">
          <div className={cn("flex items-center gap-2 transition-all", step === 'cart' ? "text-luxury-gold" : "text-luxury-gold/30")}>
            <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-[10px] font-bold">1</span>
            <span className="text-[10px] uppercase tracking-widest font-bold hidden sm:inline">Bag</span>
          </div>
          <div className="w-8 h-px bg-luxury-gold/10" />
          <div className={cn("flex items-center gap-2 transition-all", step === 'checkout' ? "text-luxury-gold" : "text-luxury-gold/30")}>
            <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-[10px] font-bold">2</span>
            <span className="text-[10px] uppercase tracking-widest font-bold hidden sm:inline">Transit</span>
          </div>
          <div className="w-8 h-px bg-luxury-gold/10" />
          <div className={cn("flex items-center gap-2 transition-all", step === 'payment' ? "text-luxury-gold" : "text-luxury-gold/30")}>
            <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-[10px] font-bold">3</span>
            <span className="text-[10px] uppercase tracking-widest font-bold hidden sm:inline">Vault</span>
          </div>
        </div>
      </div>
      
      {cart.length === 0 ? (
        <div className="text-center py-24 sm:py-32 bg-luxury-black/20 rounded-[2.5rem] sm:rounded-[3rem] border border-luxury-gold/10 shadow-2xl max-w-2xl mx-auto">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-luxury-black/40 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8 border border-luxury-gold/10">
            <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 text-luxury-gold/20" />
          </div>
          <h2 className="text-xl sm:text-2xl font-serif italic mb-6 sm:mb-8 text-luxury-cream/60">Your bag is currently empty of treasures.</h2>
          <button 
            onClick={() => navigate('/')}
            className="bg-luxury-gold text-white px-10 sm:px-12 py-4 sm:py-5 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-luxury-black transition-all shadow-xl"
          >
            Explore Collection
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-12 sm:gap-16">
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <AnimatePresence mode="wait">
              {step === 'cart' && (
                <motion.div 
                  key="cart-step"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6 sm:space-y-8"
                >
                  {cart.map(item => (
                    <div 
                      key={item.id} 
                      className="bg-luxury-black/30 backdrop-blur-xl p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border border-luxury-gold/10 shadow-2xl flex items-center gap-6 sm:gap-8 group"
                    >
                      <div className="w-24 h-32 sm:w-32 sm:h-40 rounded-2xl overflow-hidden bg-luxury-black/40 border border-luxury-gold/5 shrink-0">
                        <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2 sm:mb-4">
                          <div className="min-w-0">
                            <h3 className="text-xl sm:text-2xl font-serif font-bold mb-1 text-luxury-cream truncate">{item.name}</h3>
                            <p className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">{item.category}</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 sm:p-3 text-luxury-cream/20 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all shrink-0"
                          >
                            <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                          </button>
                        </div>
                        <div className="flex justify-between items-end">
                          <p className="text-[10px] sm:text-xs text-luxury-cream/40 font-bold uppercase tracking-widest">Qty: {item.quantity}</p>
                          <p className="text-xl sm:text-2xl font-serif font-bold text-luxury-gold">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {step === 'checkout' && (
                <motion.div 
                  key="checkout-step"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-luxury-black/30 backdrop-blur-xl p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3rem] border border-luxury-gold/10 shadow-2xl space-y-8"
                >
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-luxury-cream">Transit Details</h2>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Mansion Address</label>
                      <input 
                        className="w-full px-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none text-luxury-cream"
                        placeholder="123 Royal Crescent"
                        value={shippingData.address}
                        onChange={e => setShippingData({ ...shippingData, address: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">City</label>
                        <input 
                          className="w-full px-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none text-luxury-cream"
                          placeholder="London"
                          value={shippingData.city}
                          onChange={e => setShippingData({ ...shippingData, city: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Country</label>
                        <input 
                          className="w-full px-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none text-luxury-cream"
                          value={shippingData.country}
                          onChange={e => setShippingData({ ...shippingData, country: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div 
                  key="payment-step"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-luxury-black/30 backdrop-blur-xl p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3rem] border border-luxury-gold/10 shadow-2xl space-y-8"
                >
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-luxury-cream">Vault Access</h2>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setPaymentMethod('card')}
                        className={cn("text-[10px] uppercase tracking-widest font-bold pb-1 border-b-2 transition-all", paymentMethod === 'card' ? "text-luxury-gold border-luxury-gold" : "text-luxury-cream/20 border-transparent")}
                      >
                        Card
                      </button>
                      <button 
                        onClick={() => setPaymentMethod('transfer')}
                        className={cn("text-[10px] uppercase tracking-widest font-bold pb-1 border-b-2 transition-all", paymentMethod === 'transfer' ? "text-luxury-gold border-luxury-gold" : "text-luxury-cream/20 border-transparent")}
                      >
                        Transfer
                      </button>
                    </div>
                  </div>

                  {paymentMethod === 'card' ? (
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Cardholder Name</label>
                        <input 
                          className="w-full px-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none text-luxury-cream"
                          placeholder="LORD SHAWKEY"
                          value={paymentData.name}
                          onChange={e => setPaymentData({ ...paymentData, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Card Number</label>
                        <div className="relative">
                          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-gold/30" />
                          <input 
                            className="w-full pl-12 pr-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none text-luxury-cream"
                            placeholder="0000 0000 0000 0000"
                            value={paymentData.cardNumber}
                            onChange={e => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">Expiry</label>
                          <input 
                            className="w-full px-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none text-luxury-cream"
                            placeholder="MM/YY"
                            value={paymentData.expiry}
                            onChange={e => setPaymentData({ ...paymentData, expiry: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[8px] sm:text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40">CVC</label>
                          <input 
                            type="password"
                            maxLength={3}
                            className="w-full px-6 py-4 rounded-2xl bg-luxury-black/40 border border-luxury-gold/10 focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/60 transition-all outline-none text-luxury-cream"
                            placeholder="***"
                            value={paymentData.cvc}
                            onChange={e => setPaymentData({ ...paymentData, cvc: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-8 py-4">
                      <p className="text-luxury-cream/60 text-sm font-light italic leading-relaxed">
                        Transfer the total investment to the treasury account below. Your acquisition will be processed upon verification of the deposit.
                      </p>
                      <div className="bg-luxury-black/40 border border-luxury-gold/20 rounded-3xl p-8 space-y-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-luxury-gold/10 flex items-center justify-center border border-luxury-gold/20">
                            <Building2 className="w-6 h-6 text-luxury-gold" />
                          </div>
                          <div>
                            <p className="text-[8px] uppercase tracking-widest font-bold text-luxury-gold/40">Institution</p>
                            <p className="text-luxury-cream font-serif text-lg">Opay</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-[8px] uppercase tracking-widest font-bold text-luxury-gold/40">Account Number</p>
                            <p className="text-luxury-gold font-serif text-2xl tracking-wider">9082868627</p>
                          </div>
                          <button 
                            onClick={handleCopy}
                            className="px-6 py-3 rounded-xl bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold hover:bg-luxury-gold hover:text-white transition-all font-bold text-[10px] uppercase tracking-widest flex items-center gap-2"
                          >
                            {copied ? (
                              <>
                                <Check className="w-4 h-4" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <div>
                          <p className="text-[8px] uppercase tracking-widest font-bold text-luxury-gold/40">Account Name</p>
                          <p className="text-luxury-cream font-serif text-lg">The Nobility / Abdulbasit Moukarim</p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-luxury-black/40 backdrop-blur-3xl p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3rem] sticky top-32 shadow-2xl border border-luxury-gold/20">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-8 sm:mb-10 border-b border-luxury-gold/10 pb-6 text-luxury-cream">Investment Summary</h2>
              <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-10">
                <div className="flex justify-between text-luxury-cream/60 text-[10px] sm:text-xs uppercase tracking-widest font-bold">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-luxury-cream/60 text-[10px] sm:text-xs uppercase tracking-widest font-bold">
                  <span>Concierge Delivery</span>
                  <span className="text-luxury-gold">Complimentary</span>
                </div>
                <div className="h-px bg-luxury-gold/10 my-4" />
                <div className="flex justify-between text-luxury-cream text-lg sm:text-xl font-serif font-bold">
                  <span>Total Investment</span>
                  <span className="text-luxury-gold">${total.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {step === 'cart' && (
                  <button 
                    disabled={cart.length === 0}
                    onClick={() => setStep('checkout')}
                    className="w-full bg-luxury-gold text-white py-5 sm:py-6 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-[0.4em] hover:bg-white hover:text-luxury-black transition-all shadow-xl disabled:opacity-50"
                  >
                    Proceed to Transit
                  </button>
                )}
                {step === 'checkout' && (
                  <>
                    <button 
                      onClick={() => setStep('payment')}
                      className="w-full bg-luxury-gold text-white py-5 sm:py-6 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-[0.4em] hover:bg-white hover:text-luxury-black transition-all shadow-xl"
                    >
                      Continue to Vault
                    </button>
                    <button 
                      onClick={() => setStep('cart')}
                      className="w-full text-luxury-cream/40 text-[10px] uppercase tracking-widest font-bold hover:text-luxury-gold transition-colors"
                    >
                      Back to Bag
                    </button>
                  </>
                )}
                {step === 'payment' && (
                  <>
                    <button 
                      onClick={handleCheckout}
                      disabled={checkingOut || (paymentMethod === 'card' && (!paymentData.cardNumber || !paymentData.cvc))}
                      className="w-full bg-luxury-gold text-white py-5 sm:py-6 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-[0.4em] hover:bg-white hover:text-luxury-black transition-all shadow-xl disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                      {checkingOut ? 'Securing...' : paymentMethod === 'transfer' ? 'Confirm Transfer' : 'Confirm Acquisition'}
                    </button>
                    <button 
                      onClick={() => setStep('checkout')}
                      className="w-full text-luxury-cream/40 text-[10px] uppercase tracking-widest font-bold hover:text-luxury-gold transition-colors"
                    >
                      Back to Transit
                    </button>
                  </>
                )}
              </div>

              <div className="mt-8 flex items-center justify-center gap-3 text-luxury-gold/40">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[8px] uppercase tracking-widest font-bold">Vault Encryption Active</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name })
    });
    const data = await res.json();
    if (res.ok) {
      login(data);
      navigate('/');
    } else {
      setError(data.error);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 sm:py-24 relative overflow-hidden">
      <div className="absolute inset-0 luxury-gradient opacity-10 pointer-events-none" />
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-luxury-black/40 backdrop-blur-2xl p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] w-full max-w-lg shadow-2xl border border-luxury-gold/20 relative z-10"
      >
        <div className="text-center mb-8 sm:mb-12">
          <Crown className="w-10 h-10 sm:w-12 sm:h-12 text-luxury-gold mx-auto mb-4 sm:mb-6" />
          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-2 sm:mb-4 text-luxury-cream">{isRegister ? 'Join The Nobility' : 'Welcome Back'}</h1>
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-luxury-gold/50">Exclusivity Awaits</p>
        </div>

        {error && (
          <div className="bg-red-500/10 text-red-400 p-4 rounded-xl text-[10px] font-bold uppercase tracking-widest mb-8 text-center border border-red-500/20">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {isRegister && (
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40 ml-2">Your Name</label>
              <input 
                required
                className="w-full px-6 py-4 rounded-2xl bg-luxury-black/20 border border-luxury-gold/10 text-luxury-cream focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/40 transition-all outline-none font-serif text-lg placeholder:text-luxury-gold/20"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
          )}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40 ml-2">Email Address</label>
            <input 
              required
              type="email"
              className="w-full px-6 py-4 rounded-2xl bg-luxury-black/20 border border-luxury-gold/10 text-luxury-cream focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/40 transition-all outline-none font-serif text-lg placeholder:text-luxury-gold/20"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold/40 ml-2">Secret Key (Password)</label>
            <input 
              required
              type="password"
              className="w-full px-6 py-4 rounded-2xl bg-luxury-black/20 border border-luxury-gold/10 text-luxury-cream focus:ring-1 focus:ring-luxury-gold focus:bg-luxury-black/40 transition-all outline-none font-serif text-lg placeholder:text-luxury-gold/20"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-luxury-gold text-white py-5 sm:py-6 rounded-2xl font-bold text-[10px] sm:text-xs uppercase tracking-[0.4em] hover:bg-white hover:text-luxury-black transition-all shadow-2xl shadow-black/40 mt-4"
          >
            {isRegister ? 'Accept Invitation' : 'Enter Mansion'}
          </button>
        </form>

        <div className="mt-8 sm:mt-12 text-center">
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-[10px] uppercase tracking-widest font-bold text-luxury-cream/40 hover:text-luxury-gold transition-colors"
          >
            {isRegister ? "Already a Member? Enter" : "Request an Invitation"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// --- App Wrapper ---

export default function App() {
  const [user, setUser] = useState<UserData | null>(() => {
    const saved = localStorage.getItem('vv_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const login = (u: UserData) => {
    setUser(u);
    localStorage.setItem('vv_user', JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vv_user');
  };

  const updateUser = (u: UserData) => {
    setUser(u);
    localStorage.setItem('vv_user', JSON.stringify(u));
  };

  const addToCart = (p: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === p.id);
      if (existing) {
        return prev.map(item => item.id === p.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...p, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total }}>
        <SearchContext.Provider value={{ searchQuery, setSearchQuery }}>
          <Router>
            <div className="min-h-screen bg-royal-green text-luxury-cream font-sans selection:bg-luxury-gold selection:text-white">
              <Navbar />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/orders" element={<OrderHistory />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/login" element={<Login />} />
                </Routes>
              </main>
              <footer className="border-t border-luxury-gold/10 py-12 sm:py-24 mt-24 bg-luxury-black/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-12">
                  <div className="text-2xl font-serif font-bold tracking-[0.2em] gold-text">THE NOBILITY</div>
                  <div className="flex flex-wrap justify-center gap-8 sm:gap-12 text-[10px] uppercase tracking-widest font-bold text-luxury-cream/30">
                    <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-luxury-gold transition-colors">Concierge</a>
                    <a href="#" className="hover:text-luxury-gold transition-colors">Returns</a>
                  </div>
                  <div className="text-[10px] uppercase tracking-widest font-bold text-luxury-cream/20 text-center md:text-right">© 2026 The Nobility. All rights reserved.</div>
                </div>
              </footer>
            </div>
          </Router>
        </SearchContext.Provider>
      </CartContext.Provider>
    </AuthContext.Provider>
  );
}
