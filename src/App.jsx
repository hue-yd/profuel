import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  HashRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
  Navigate,
  useLocation,
} from 'react-router-dom';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  User,
  LogOut,
  Search,
  Flame,
  Dumbbell,
  CheckCircle2,
  ArrowLeft,
  Clock,
  ShieldCheck,
  Utensils,
  X,
  Package,
  MapPin,
} from 'lucide-react';

// ==========================================
// 1. MOCK API DATA (High-Protein Meals)
// ==========================================
const INITIAL_MEALS = [
  {
    id: '1',
    name: 'Grilled Chicken Power Bowl',
    category: 'Poultry',
    price: 249,
    protein: 48,
    calories: 520,
    carbs: 42,
    fats: 14,
    prepTime: '15 mins',
    badge: 'Best Seller',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    description:
      'Herb-marinated chargrilled chicken breast served over tricolor quinoa, steamed broccoli florets, roasted sweet potato cubes, and fresh avocado.',
  },
  {
    id: '2',
    name: 'Crispy Teriyaki Tofu Bowl',
    category: 'Plant-Based',
    price: 219,
    protein: 34,
    calories: 480,
    carbs: 54,
    fats: 12,
    prepTime: '12 mins',
    badge: 'Vegan High-Protein',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    description:
      'Oven-baked sesame teriyaki tofu glazed in low-sugar soy reduction with shelled edamame, shredded purple cabbage, carrots, and steamed brown rice.',
  },
  {
    id: '3',
    name: 'Garlic Herb Seared Salmon',
    category: 'Seafood',
    price: 329,
    protein: 44,
    calories: 560,
    carbs: 38,
    fats: 22,
    prepTime: '18 mins',
    badge: 'Omega-3 Rich',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    description:
      'Pan-seared Norwegian salmon fillet seasoned with lemon garlic herbs, paired with charred asparagus spears and fluffy jasmine rice.',
  },
  {
    id: '4',
    name: 'Whey Berry Protein Pancakes',
    category: 'Breakfast',
    price: 199,
    protein: 38,
    calories: 430,
    carbs: 46,
    fats: 9,
    prepTime: '10 mins',
    badge: 'Post-Workout',
    image:
      'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80',
    description:
      'Fluffy oat and vanilla whey protein pancake stack topped with fresh blueberries, sliced strawberries, and sugar-free maple drizzle.',
  },
  {
    id: '5',
    name: 'Spicy Lean Beef Bulgogi Bowl',
    category: 'Beef',
    price: 279,
    protein: 52,
    calories: 590,
    carbs: 48,
    fats: 18,
    prepTime: '15 mins',
    badge: 'Max Protein',
    image:
      'https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=800&q=80',
    description:
      'Lean grass-fed sirloin strips marinated in smoky gochujang-soy glaze, topped with a jammy soft-boiled egg, kimchi, and toasted sesame seeds.',
  },
  {
    id: '6',
    name: 'Choco Peanut Whey Shake',
    category: 'Shakes',
    price: 169,
    protein: 35,
    calories: 340,
    carbs: 28,
    fats: 10,
    prepTime: '5 mins',
    badge: 'Quick Fuel',
    image:
      'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=800&q=80',
    description:
      'Double-rich chocolate whey isolate blended with natural roasted peanut butter, frozen banana, unsweetened almond milk, and ice.',
  },
];

// ==========================================
// 2. CONTEXT API (Global State Management)
// ==========================================
const StoreContext = createContext(null);

export const useStore = () => useContext(StoreContext);

function StoreProvider({ children }) {
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('profuel_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('profuel_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('profuel_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Simulated Async API Fetch on Mount
  useEffect(() => {
    let active = true;
    const fetchMeals = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 400));
      if (active) {
        setMeals(INITIAL_MEALS);
        setIsLoading(false);
      }
    };
    fetchMeals();
    return () => {
      active = false;
    };
  }, []);

  // Persist Cart & Update Document Title
  useEffect(() => {
    localStorage.setItem('profuel_cart', JSON.stringify(cart));
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.title =
      totalCount > 0
        ? `(${totalCount}) ProFuel — High-Protein Meal Prep`
        : 'ProFuel — High-Protein Meal Prep';
  }, [cart]);

  // Persist Orders
  useEffect(() => {
    localStorage.setItem('profuel_orders', JSON.stringify(orders));
  }, [orders]);

  // Persist Auth User
  useEffect(() => {
    if (user) {
      localStorage.setItem('profuel_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('profuel_user');
    }
  }, [user]);

  // Cart Actions
  const addToCart = (meal) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === meal.id);
      if (existing) {
        return prev.map((item) =>
          item.id === meal.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...meal, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const placeOrder = (fulfillmentType) => {
    if (cart.length === 0) return null;
    const newOrder = {
      id: `PF-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleString([], {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      fulfillmentType,
      items: [...cart],
      totalPrice: cart.reduce((sum, i) => sum + i.price * i.qty, 0),
      totalProtein: cart.reduce((sum, i) => sum + i.protein * i.qty, 0),
      totalCalories: cart.reduce((sum, i) => sum + i.calories * i.qty, 0),
      status: 'Preparing',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    return newOrder;
  };

  // Auth Actions
  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  // Derived Totals
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartProtein = cart.reduce((sum, item) => sum + item.protein * item.qty, 0);
  const cartCalories = cart.reduce(
    (sum, item) => sum + item.calories * item.qty,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        meals,
        isLoading,
        cart,
        orders,
        user,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQty,
        removeFromCart,
        placeOrder,
        login,
        logout,
        cartCount,
        cartSubtotal,
        cartProtein,
        cartCalories,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

// ==========================================
// 3. REUSABLE UI COMPONENTS
// ==========================================
function Header() {
  const { user, logout, cartCount, setIsCartOpen } = useStore();
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? 'text-emerald-600 font-semibold'
      : 'text-slate-600 hover:text-slate-900 font-medium';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm group-hover:bg-emerald-700 transition">
            <Dumbbell className="w-5 h-5" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Pro<span className="text-emerald-600">Fuel</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm">
          <Link to="/" className={isActive('/')}>
            Menu
          </Link>
          <Link to="/about" className={isActive('/about')}>
            Nutrition & Kitchen
          </Link>
          <Link to="/orders" className={isActive('/orders')}>
            My Orders
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full text-xs font-medium text-slate-700">
              <User className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline max-w-[110px] truncate">
                {user.name}
              </span>
              <button
                onClick={logout}
                title="Sign Out"
                className="ml-1 text-slate-400 hover:text-rose-600 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm font-semibold text-slate-700 hover:text-emerald-600 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition"
            >
              Sign In
            </Link>
          )}

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl text-sm font-semibold transition cursor-pointer shadow-sm"
          >
            <ShoppingBag className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span className="bg-emerald-500 text-slate-950 text-xs font-extrabold px-1.5 py-0.5 rounded-full leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="flex md:hidden border-t border-slate-100 px-4 py-2 justify-around text-xs bg-slate-50">
        <Link to="/" className={isActive('/')}>
          Menu
        </Link>
        <Link to="/about" className={isActive('/about')}>
          Nutrition Info
        </Link>
        <Link to="/orders" className={isActive('/orders')}>
          My Orders
        </Link>
      </div>
    </header>
  );
}

function MealCard({ meal }) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(meal);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      <Link to={`/meal/${meal.id}`} className="block relative h-48 bg-slate-100 overflow-hidden group">
        <img
          src={meal.image}
          alt={meal.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          onError={(e) => {
            e.target.src =
              'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80';
          }}
        />
        {meal.badge && (
          <span className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
            {meal.badge}
          </span>
        )}
        <span className="absolute bottom-3 right-3 bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow">
          {meal.protein}g Protein
        </span>
      </Link>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
          <span className="font-medium text-emerald-700">{meal.category}</span>
          <span className="flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            {meal.calories} kcal
          </span>
        </div>

        <Link
          to={`/meal/${meal.id}`}
          className="text-base font-bold text-slate-900 hover:text-emerald-600 transition line-clamp-1"
        >
          {meal.name}
        </Link>

        <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 flex-1">
          {meal.description}
        </p>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-lg font-extrabold text-slate-900">
            ₱{meal.price}
          </span>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              added
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {added ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Added
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" /> Add to Bag
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQty,
    removeFromCart,
    cartSubtotal,
    cartProtein,
    cartCalories,
    user,
    placeOrder,
  } = useStore();
  const navigate = useNavigate();
  const [fulfillment, setFulfillment] = useState('Local Delivery');

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    if (!user) {
      setIsCartOpen(false);
      navigate('/login');
      return;
    }
    const order = placeOrder(fulfillment);
    if (order) {
      navigate('/orders');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-extrabold text-slate-900">Your Meal Bag</h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Macro Summary Bar */}
        {cart.length > 0 && (
          <div className="bg-emerald-50 border-b border-emerald-100 px-5 py-3 flex items-center justify-around text-xs">
            <div className="text-center">
              <p className="text-emerald-700 font-medium">Total Protein</p>
              <p className="text-base font-extrabold text-emerald-900">
                {cartProtein}g
              </p>
            </div>
            <div className="h-6 w-px bg-emerald-200" />
            <div className="text-center">
              <p className="text-emerald-700 font-medium">Total Calories</p>
              <p className="text-base font-extrabold text-emerald-900">
                {cartCalories} kcal
              </p>
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600 font-semibold">Your bag is empty</p>
              <p className="text-xs text-slate-400 mt-1">
                Add high-protein meals from the menu to calculate your macros.
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 bg-slate-50 p-3 rounded-xl border border-slate-200"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-emerald-700 font-medium">
                    {item.protein * item.qty}g protein • {item.calories * item.qty} kcal
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-slate-900">
                      ₱{item.price * item.qty}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-6 h-6 rounded-md bg-white border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-6 h-6 rounded-md bg-white border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Checkout Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {['Local Delivery', 'Store Pickup'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFulfillment(option)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    fulfillment === option
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between text-base font-extrabold text-slate-900">
              <span>Total Amount</span>
              <span>₱{cartSubtotal}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition cursor-pointer shadow-sm"
            >
              {user ? 'Place Order Now' : 'Sign In to Checkout'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 4. ROUTED PAGES
// ==========================================
function MenuPage() {
  const { meals, isLoading } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Poultry', 'Beef', 'Seafood', 'Plant-Based', 'Breakfast', 'Shakes'];

  const filteredMeals = meals.filter((meal) => {
    const matchesCat =
      selectedCategory === 'All' || meal.category === selectedCategory;
    const matchesSearch =
      meal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meal.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero Section */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-xl">
          <span className="inline-block bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full mb-3">
            Macro-Balanced Daily Meal Prep
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Clean High-Protein Meals, Ready When You Train.
          </h1>
          <p className="text-slate-300 text-sm mt-3 leading-relaxed">
            Every ProFuel meal is weighed to the gram for accurate protein and calorie tracking—cooked fresh daily with zero refined sugars.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 w-full md:w-auto shrink-0">
          <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-2xl text-center">
            <p className="text-2xl font-extrabold text-emerald-400">34g–52g</p>
            <p className="text-xs text-slate-400 mt-1">Protein / Meal</p>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-2xl text-center">
            <p className="text-2xl font-extrabold text-emerald-400">100%</p>
            <p className="text-xs text-slate-400 mt-1">Freshly Prepped</p>
          </div>
        </div>
      </div>

      {/* Search & Category Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search meals or ingredients..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Meal Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-80 rounded-2xl bg-slate-200 animate-pulse"
            />
          ))}
        </div>
      ) : filteredMeals.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <p className="text-slate-700 font-bold">No matching meals found</p>
          <p className="text-xs text-slate-400 mt-1">
            Try clearing your search or selecting another category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMeals.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
}

// Dynamic Route using useParams (/meal/:id)
function MealDetailPage() {
  const { id } = useParams();
  const { meals, addToCart, setIsCartOpen } = useStore();
  const meal = meals.find((m) => m.id === id);

  if (!meal) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-700 font-bold mb-4">Meal not found.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-emerald-600 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Full Menu
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-2">
        <div className="h-72 md:h-auto bg-slate-100">
          <img
            src={meal.image}
            alt={meal.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 mb-2">
              <span>{meal.category}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-500">
                <Clock className="w-3.5 h-3.5" /> {meal.prepTime}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold text-slate-900">
              {meal.name}
            </h1>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              {meal.description}
            </p>

            {/* Macro Breakdown Grid */}
            <div className="grid grid-cols-4 gap-2 my-6">
              <div className="bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl text-center">
                <p className="text-base font-extrabold text-emerald-800">
                  {meal.protein}g
                </p>
                <p className="text-[11px] text-emerald-700 font-medium">Protein</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-center">
                <p className="text-base font-extrabold text-slate-800">
                  {meal.calories}
                </p>
                <p className="text-[11px] text-slate-500 font-medium">Calories</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-center">
                <p className="text-base font-extrabold text-slate-800">
                  {meal.carbs}g
                </p>
                <p className="text-[11px] text-slate-500 font-medium">Carbs</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-center">
                <p className="text-base font-extrabold text-slate-800">
                  {meal.fats}g
                </p>
                <p className="text-[11px] text-slate-500 font-medium">Fats</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400">Price per meal</p>
              <p className="text-2xl font-extrabold text-slate-900">
                ₱{meal.price}
              </p>
            </div>
            <button
              onClick={() => {
                addToCart(meal);
                setIsCartOpen(true);
              }}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl text-sm font-bold transition cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" /> Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          How ProFuel Prepares Your Meals
        </h1>
        <p className="text-sm text-slate-600 mt-3 leading-relaxed">
          We partner with certified sports nutritionists and local kitchens to prepare high-protein, macro-counted meals that help you stay consistent with muscle gain, fat loss, or busy workdays.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <Utensils className="w-6 h-6 text-emerald-600 mb-3" />
            <h3 className="font-bold text-slate-900 text-sm">
              Precision Macro Weighing
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Every protein source, complex carb, and healthy fat is portioned on calibrated digital scales before sealing.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <ShieldCheck className="w-6 h-6 text-emerald-600 mb-3" />
            <h3 className="font-bold text-slate-900 text-sm">
              Zero Artificial Preservatives
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Cooked fresh each morning using olive oil, natural herbs, and clean whole ingredients.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <MapPin className="w-6 h-6 text-emerald-600 mb-3" />
            <h3 className="font-bold text-slate-900 text-sm">
              Pickup & Chilled Delivery
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Order ahead for quick store pickup or insulated doorstep delivery ready to heat in 2 minutes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Protected Route (/orders)
function OrdersPage() {
  const { user, orders } = useStore();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900">My Orders</h1>
        <p className="text-xs text-slate-500 mt-1">
          Signed in as {user.name} ({user.email})
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-700 font-bold">No orders yet</p>
          <p className="text-xs text-slate-400 mt-1 mb-5">
            Your placed meal prep orders and macro summaries will appear here.
          </p>
          <Link
            to="/"
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition"
          >
            Browse High-Protein Menu
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <span className="text-sm font-extrabold text-slate-900">
                    Order #{order.id}
                  </span>
                  <span className="text-xs text-slate-400 ml-2">
                    {order.date}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                    {order.fulfillmentType}
                  </span>
                  <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="py-3 space-y-1.5">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-xs text-slate-600"
                  >
                    <span>
                      {item.qty}x {item.name}
                    </span>
                    <span className="font-semibold">
                      ₱{item.price * item.qty}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-700">
                  Total Macros: {order.totalProtein}g Protein • {order.totalCalories} kcal
                </span>
                <span className="text-sm font-extrabold text-slate-900">
                  Paid: ₱{order.totalPrice}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function LoginPage() {
  const { login, user } = useStore();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/orders" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email and password.');
      return;
    }
    setError('');
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 400));
    login({
      name: name.trim() || email.split('@')[0],
      email: email.trim(),
    });
    setSubmitting(false);
    navigate('/');
  };

  const handleQuickDemoLogin = () => {
    login({
      name: 'Alex Reyes',
      email: 'alex.reyes@profuel.ph',
    });
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="text-center mb-6">
          <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3">
            <Dumbbell className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900">
            Sign in to ProFuel
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Access checkout and track your high-protein meal orders.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jamie Garcia"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition cursor-pointer"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px bg-slate-200 flex-1" />
          <span className="text-[11px] font-semibold text-slate-400 uppercase">
            or
          </span>
          <div className="h-px bg-slate-200 flex-1" />
        </div>

        <button
          type="button"
          onClick={handleQuickDemoLogin}
          className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition cursor-pointer"
        >
          Continue with Quick Demo Account
        </button>
      </div>
    </div>
  );
}

// ==========================================
// 5. MAIN APP SHELL
// ==========================================
export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
          <Header />
          <CartDrawer />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<MenuPage />} />
              <Route path="/meal/:id" element={<MealDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <footer className="bg-white border-t border-slate-200 mt-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
              <span>© 2026 ProFuel. Fresh High-Protein Meals Prepared Daily.</span>
              <span>Macro-Counted Nutrition • Store Pickup & Local Delivery</span>
            </div>
          </footer>
        </div>
      </HashRouter>
    </StoreProvider>
  );
}