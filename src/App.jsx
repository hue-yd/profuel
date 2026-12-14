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
  Tag,
  Target,
  Eye,
  RotateCcw,
  FastForward,
  AlertCircle,
  Phone,
  Edit3,
  Settings,
  Moon,
  Sun,
  Bell,
  Leaf,
  ChefHat,
  Sparkles,
} from 'lucide-react';

// ==========================================
// 1. MOCK API DATA (9 High-Protein Meals & Builder Options)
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
    ingredients: [
      'Chicken Breast (180g)',
      'Tricolor Quinoa',
      'Steamed Broccoli',
      'Roasted Sweet Potato',
      'Fresh Avocado',
      'Extra Virgin Olive Oil & Herbs',
    ],
    allergens: ['None (Gluten-Free, Dairy-Free)'],
    heatingInstructions:
      'Remove avocado cup before heating. Microwave container with lid vented for 90–120 seconds on High.',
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
    ingredients: [
      'Firm Non-GMO Tofu (200g)',
      'Steamed Brown Rice',
      'Shelled Edamame',
      'Purple Cabbage & Carrots',
      'Low-Sugar Tamari Glaze',
      'Toasted Sesame Seeds',
    ],
    allergens: ['Soy', 'Sesame'],
    heatingInstructions:
      'Vent lid slightly and microwave for 90 seconds, or stir-fry in a non-stick pan for 2 minutes.',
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
    ingredients: [
      'Norwegian Salmon Fillet (170g)',
      'Steamed Jasmine Rice',
      'Charred Asparagus Spears',
      'Roasted Garlic & Lemon Zest',
      'Cold-Pressed Olive Oil',
    ],
    allergens: ['Fish (Salmon)'],
    heatingInstructions:
      'Microwave on Medium-High (70% power) for 75–90 seconds so the salmon stays tender and moist.',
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
    ingredients: [
      'Rolled Oat Flour',
      'Vanilla Whey Protein Isolate',
      'Pasteurized Egg Whites',
      'Fresh Blueberries & Strawberries',
      'Zero-Sugar Maple Syrup',
    ],
    allergens: ['Milk (Whey)', 'Eggs', 'Oats'],
    heatingInstructions:
      'Remove berry & syrup cup. Microwave pancakes for 45–60 seconds, then top with berries and syrup.',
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
    ingredients: [
      'Lean Beef Sirloin Strips (190g)',
      'Steamed White & Brown Rice Blend',
      'Soft-Boiled Omega Egg',
      'Fermented Napa Kimchi',
      'Gochujang & Garlic Marinade',
    ],
    allergens: ['Eggs', 'Soy', 'Sesame'],
    heatingInstructions:
      'Remove kimchi cup before heating. Microwave beef and rice for 90 seconds, then add cold kimchi on top.',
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
    ingredients: [
      'Chocolate Whey Isolate (1.5 Scoops)',
      'Natural Unsweetened Peanut Butter',
      'Ripe Cavendish Banana',
      'Unsweetened Almond Milk',
      'Raw Cacao Powder',
    ],
    allergens: ['Milk (Whey)', 'Peanuts', 'Tree Nuts (Almond)'],
    heatingInstructions:
      'Served chilled! Shake bottle well for 10 seconds before drinking. Best consumed within 24 hours.',
  },
  {
    id: '7',
    name: 'Lemon Pepper Turkey Meatballs',
    category: 'Poultry',
    price: 259,
    protein: 46,
    calories: 510,
    carbs: 40,
    fats: 15,
    prepTime: '14 mins',
    badge: 'Lean & Savory',
    image:
      'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80',
    description:
      'House-rolled lean ground turkey meatballs seasoned with cracked black pepper and oregano, served with roasted baby potatoes and green beans.',
    ingredients: [
      'Lean Ground Turkey (185g)',
      'Herb-Roasted Baby Potatoes',
      'Blanched French Green Beans',
      'Cracked Black Pepper & Oregano',
      'Light Marinara Dipping Cup',
    ],
    allergens: ['Eggs'],
    heatingInstructions:
      'Remove marinara cup, vent lid, and microwave for 90 seconds on High.',
  },
  {
    id: '8',
    name: 'Garlic Butter Shrimp & Quinoa',
    category: 'Seafood',
    price: 299,
    protein: 43,
    calories: 470,
    carbs: 41,
    fats: 13,
    prepTime: '12 mins',
    badge: 'Low Calorie',
    image:
      'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&w=800&q=80',
    description:
      'Jumbo tiger prawns seared in light garlic herb butter, paired with fluffy tricolor quinoa, cherry tomatoes, and baby spinach.',
    ingredients: [
      'Jumbo Tiger Prawns (180g)',
      'Tricolor Quinoa',
      'Sautéed Baby Spinach',
      'Roasted Cherry Tomatoes',
      'Garlic & Parsley Drizzle',
    ],
    allergens: ['Shellfish (Shrimp)', 'Milk'],
    heatingInstructions:
      'Microwave on Medium-High for 60–75 seconds to avoid overcooking the shrimp.',
  },
  {
    id: '9',
    name: 'Mediterranean Chickpea & Edamame Bowl',
    category: 'Plant-Based',
    price: 209,
    protein: 32,
    calories: 495,
    carbs: 56,
    fats: 14,
    prepTime: '10 mins',
    badge: 'High Fiber',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    description:
      'Spiced roasted chickpeas and shelled edamame tossed with cucumber, Kalamata olives, quinoa, and creamy lemon-tahini dressing.',
    ingredients: [
      'Roasted Spiced Chickpeas',
      'Shelled Edamame Beans',
      'Tricolor Quinoa',
      'Cucumber & Cherry Tomatoes',
      'Lemon-Tahini Dressing Cup',
    ],
    allergens: ['Sesame (Tahini)'],
    heatingInstructions:
      'Can be enjoyed chilled or lightly warmed for 45 seconds before adding the tahini dressing.',
  },
];

// Custom Bowl Builder Options with Individual Prices & Macros
const BUILDER_OPTIONS = {
  proteins: [
    {
      id: 'p-chicken',
      name: 'Chargrilled Chicken Breast (180g)',
      protein: 42,
      calories: 250,
      carbs: 0,
      fats: 6,
      price: 145,
    },
    {
      id: 'p-turkey',
      name: 'Lemon Pepper Turkey Meatballs (185g)',
      protein: 40,
      calories: 265,
      carbs: 4,
      fats: 8,
      price: 155,
    },
    {
      id: 'p-beef',
      name: 'Lean Beef Sirloin Strips (180g)',
      protein: 46,
      calories: 310,
      carbs: 2,
      fats: 12,
      price: 175,
    },
    {
      id: 'p-shrimp',
      name: 'Garlic Herb Tiger Prawns (180g)',
      protein: 39,
      calories: 210,
      carbs: 2,
      fats: 4,
      price: 185,
    },
    {
      id: 'p-salmon',
      name: 'Herb-Seared Salmon Fillet (170g)',
      protein: 38,
      calories: 340,
      carbs: 0,
      fats: 18,
      price: 215,
    },
    {
      id: 'p-tofu',
      name: 'Baked Teriyaki Tofu (200g)',
      protein: 28,
      calories: 230,
      carbs: 10,
      fats: 9,
      price: 120,
    },
  ],
  carbs: [
    {
      id: 'c-quinoa',
      name: 'Tricolor Quinoa (150g)',
      protein: 6,
      calories: 180,
      carbs: 32,
      fats: 3,
      price: 45,
    },
    {
      id: 'c-brown',
      name: 'Steamed Brown Rice (150g)',
      protein: 4,
      calories: 170,
      carbs: 36,
      fats: 1,
      price: 35,
    },
    {
      id: 'c-sweetpotato',
      name: 'Roasted Sweet Potato Cubes (150g)',
      protein: 3,
      calories: 150,
      carbs: 34,
      fats: 1,
      price: 40,
    },
    {
      id: 'c-none',
      name: 'No Carb (Low-Carb Keto Base)',
      protein: 0,
      calories: 0,
      carbs: 0,
      fats: 0,
      price: 0,
    },
  ],
  veggies: [
    {
      id: 'v-broccoli',
      name: 'Steamed Broccoli Florets',
      protein: 3,
      calories: 45,
      carbs: 8,
      fats: 0,
      price: 30,
    },
    {
      id: 'v-asparagus',
      name: 'Charred Asparagus Spears',
      protein: 3,
      calories: 40,
      carbs: 6,
      fats: 1,
      price: 45,
    },
    {
      id: 'v-edamame',
      name: 'Shelled Edamame & Cabbage',
      protein: 8,
      calories: 95,
      carbs: 9,
      fats: 3,
      price: 40,
    },
    {
      id: 'v-spinach',
      name: 'Garlic Sautéed Baby Spinach',
      protein: 3,
      calories: 35,
      carbs: 4,
      fats: 1,
      price: 35,
    },
  ],
  boosters: [
    {
      id: 'b-none',
      name: 'Herb Olive Oil Drizzle',
      protein: 0,
      calories: 35,
      carbs: 1,
      fats: 4,
      price: 0,
    },
    {
      id: 'b-egg',
      name: 'Soft-Boiled Omega Egg',
      protein: 6,
      calories: 70,
      carbs: 1,
      fats: 5,
      price: 25,
    },
    {
      id: 'b-kimchi',
      name: 'Fermented Napa Kimchi Cup',
      protein: 2,
      calories: 25,
      carbs: 4,
      fats: 0,
      price: 30,
    },
    {
      id: 'b-avocado',
      name: 'Fresh Sliced Avocado (Half)',
      protein: 2,
      calories: 80,
      carbs: 4,
      fats: 7,
      price: 45,
    },
    {
      id: 'b-double-chicken',
      name: 'Extra Grilled Chicken (+100g)',
      protein: 22,
      calories: 130,
      carbs: 0,
      fats: 3,
      price: 75,
    },
    {
      id: 'b-double-beef',
      name: 'Extra Lean Beef Sirloin (+100g)',
      protein: 24,
      calories: 165,
      carbs: 1,
      fats: 6,
      price: 90,
    },
  ],
};

// ==========================================
// 2. CONTEXT API (Global State Management)
// ==========================================
const StoreContext = createContext(null);

export const useStore = () => useContext(StoreContext);

function StoreProvider({ children }) {
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedModalMeal, setSelectedModalMeal] = useState(null);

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

  const [macroGoals, setMacroGoals] = useState(() => {
    try {
      const saved = localStorage.getItem('profuel_macro_goals');
      return saved ? JSON.parse(saved) : { protein: 150, calories: 2000 };
    } catch {
      return { protein: 150, calories: 2000 };
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('profuel_dark_mode') === 'true';
    } catch {
      return false;
    }
  });

  const [appSettings, setAppSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('profuel_app_settings');
      return saved
        ? JSON.parse(saved)
        : {
            defaultFulfillment: 'Local Delivery',
            includeCutlery: false,
            orderAlerts: true,
            macroReminders: true,
          };
    } catch {
      return {
        defaultFulfillment: 'Local Delivery',
        includeCutlery: false,
        orderAlerts: true,
        macroReminders: true,
      };
    }
  });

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

  useEffect(() => {
    localStorage.setItem('profuel_cart', JSON.stringify(cart));
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.title =
      totalCount > 0
        ? `(${totalCount}) ProFuel — High-Protein Meal Prep`
        : 'ProFuel — High-Protein Meal Prep';
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('profuel_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('profuel_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('profuel_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('profuel_macro_goals', JSON.stringify(macroGoals));
  }, [macroGoals]);

  useEffect(() => {
    localStorage.setItem('profuel_dark_mode', String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('profuel_app_settings', JSON.stringify(appSettings));
  }, [appSettings]);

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

  const reorderItems = (orderItems) => {
    setCart((prev) => {
      let updated = [...prev];
      orderItems.forEach((orderItem) => {
        const existingIndex = updated.findIndex((i) => i.id === orderItem.id);
        if (existingIndex > -1) {
          updated[existingIndex] = {
            ...updated[existingIndex],
            qty: updated[existingIndex].qty + orderItem.qty,
          };
        } else {
          updated.push({ ...orderItem });
        }
      });
      return updated;
    });
    setIsCartOpen(true);
  };

  const advanceOrderStatus = (orderId) => {
    const flow = ['Preparing', 'Out for Delivery', 'Delivered'];
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = flow.indexOf(order.status);
        const nextStatus =
          idx >= 0 && idx < flow.length - 1 ? flow[idx + 1] : 'Delivered';
        return { ...order, status: nextStatus };
      })
    );
  };

  const placeOrder = ({
    fulfillmentType,
    deliveryAddress = '',
    contactPhone = '',
    promoCode = '',
    discountAmount = 0,
    finalTotal = 0,
  }) => {
    if (cart.length === 0) return null;
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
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
      deliveryAddress:
        fulfillmentType === 'Local Delivery'
          ? deliveryAddress
          : 'Main Store Counter',
      contactPhone,
      includeCutlery: appSettings.includeCutlery,
      promoCode,
      discountAmount,
      subtotal,
      items: [...cart],
      totalPrice: finalTotal || subtotal,
      totalProtein: cart.reduce((sum, i) => sum + i.protein * i.qty, 0),
      totalCalories: cart.reduce((sum, i) => sum + i.calories * i.qty, 0),
      status: 'Preparing',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    return newOrder;
  };

  const login = (userData) => setUser(userData);
  const updateUserProfile = (updates) =>
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  const logout = () => setUser(null);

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
        macroGoals,
        setMacroGoals,
        darkMode,
        setDarkMode,
        appSettings,
        setAppSettings,
        isCartOpen,
        setIsCartOpen,
        selectedModalMeal,
        setSelectedModalMeal,
        addToCart,
        updateQty,
        removeFromCart,
        reorderItems,
        advanceOrderStatus,
        placeOrder,
        login,
        updateUserProfile,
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
  const { user, logout, cartCount, setIsCartOpen, darkMode } = useStore();
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? 'text-emerald-500 font-semibold'
      : 'text-slate-600 hover:text-slate-900 font-medium';

  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur border-b transition-colors ${
        darkMode
          ? 'bg-slate-900/95 border-slate-800'
          : 'bg-white/95 border-slate-200'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm group-hover:bg-emerald-700 transition">
            <Dumbbell className="w-5 h-5" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Pro<span className="text-emerald-500">Fuel</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm">
          <Link to="/" className={isActive('/')}>
            Menu
          </Link>
          <Link to="/builder" className={isActive('/builder')}>
            Build a Bowl
          </Link>
          <Link to="/about" className={isActive('/about')}>
            About & Kitchen
          </Link>
          <Link to="/orders" className={isActive('/orders')}>
            Order History
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full text-xs font-medium text-slate-700">
              <Link
                to="/profile"
                className="flex items-center gap-1.5 hover:text-emerald-500 transition"
                title="Edit Delivery Address & Profile"
              >
                <User className="w-3.5 h-3.5 text-emerald-500" />
                <span className="hidden sm:inline max-w-[110px] truncate">
                  {user.name}
                </span>
              </Link>
              <Link
                to="/settings"
                title="Settings"
                className={`ml-1 transition ${
                  location.pathname === '/settings'
                    ? 'text-emerald-500'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
              </Link>
              <button
                onClick={logout}
                title="Sign Out"
                className="ml-0.5 text-slate-400 hover:text-rose-500 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm font-semibold text-slate-700 hover:text-emerald-500 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition"
            >
              Sign In
            </Link>
          )}

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-sm font-semibold transition cursor-pointer shadow-sm"
          >
            <ShoppingBag className="w-4 h-4 text-white" />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span className="bg-slate-950 text-emerald-400 text-xs font-extrabold px-1.5 py-0.5 rounded-full leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="flex md:hidden border-t border-slate-100 px-4 py-2 justify-around text-xs bg-slate-50">
        <Link to="/" className={isActive('/')}>
          Menu
        </Link>
        <Link to="/builder" className={isActive('/builder')}>
          Build Bowl
        </Link>
        <Link to="/about" className={isActive('/about')}>
          About
        </Link>
        <Link to="/orders" className={isActive('/orders')}>
          Orders
        </Link>
      </div>
    </header>
  );
}

function MealCard({ meal }) {
  const { addToCart, setSelectedModalMeal } = useStore();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(meal);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <div
      onClick={() => setSelectedModalMeal(meal)}
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col cursor-pointer group"
    >
      <div className="relative h-48 bg-slate-100 overflow-hidden">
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
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs opacity-95 group-hover:bg-emerald-600 group-hover:text-white transition">
          <Eye className="w-3 h-3" /> Details
        </span>
        <span className="absolute bottom-3 right-3 bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow">
          {meal.protein}g Protein
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
          <span className="font-medium text-emerald-600">{meal.category}</span>
          <span className="flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            {meal.calories} kcal
          </span>
        </div>

        <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-500 transition line-clamp-1">
          {meal.name}
        </h3>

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

// ==========================================
// MEAL DETAIL MODAL
// ==========================================
function MealDetailModal() {
  const { selectedModalMeal, setSelectedModalMeal, addToCart, setIsCartOpen } =
    useStore();

  if (!selectedModalMeal) return null;

  const meal = selectedModalMeal;

  const handleModalAdd = () => {
    addToCart(meal);
    setSelectedModalMeal(null);
    setIsCartOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={() => setSelectedModalMeal(null)}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
      />

      <div className="relative z-10 bg-white w-full max-w-2xl rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <button
          onClick={() => setSelectedModalMeal(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto">
          <div className="h-56 sm:h-64 bg-slate-100 relative">
            <img
              src={meal.image}
              alt={meal.name}
              className="w-full h-full object-cover"
            />
            {meal.badge && (
              <span className="absolute bottom-4 left-4 bg-slate-900/85 text-white text-xs font-bold px-3 py-1 rounded-full">
                {meal.badge}
              </span>
            )}
          </div>

          <div className="p-6 space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 mb-1">
                <span>{meal.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-slate-500">
                  <Clock className="w-3.5 h-3.5" /> Prep: {meal.prepTime}
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {meal.name}
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {meal.description}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl text-center">
                <p className="text-lg font-extrabold text-emerald-800">
                  {meal.protein}g
                </p>
                <p className="text-[11px] font-semibold text-emerald-700">
                  Protein
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-center">
                <p className="text-lg font-extrabold text-slate-800">
                  {meal.calories}
                </p>
                <p className="text-[11px] font-semibold text-slate-500">
                  Calories
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-center">
                <p className="text-lg font-extrabold text-slate-800">
                  {meal.carbs}g
                </p>
                <p className="text-[11px] font-semibold text-slate-500">Carbs</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-center">
                <p className="text-lg font-extrabold text-slate-800">
                  {meal.fats}g
                </p>
                <p className="text-[11px] font-semibold text-slate-500">Fats</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                  Whole Ingredients
                </h4>
                <ul className="space-y-1 text-xs text-slate-600 list-disc list-inside">
                  {(meal.ingredients || []).map((ing, idx) => (
                    <li key={idx}>{ing}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <div className="bg-amber-50/70 p-3.5 rounded-2xl border border-amber-200">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1">
                    Allergen Information
                  </h4>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {(meal.allergens || ['None']).map((allergy, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-bold bg-white text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full"
                      >
                        {allergy}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-emerald-50/60 p-3.5 rounded-2xl border border-emerald-200">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-1">
                    Heating & Storage
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {meal.heatingInstructions}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 sm:px-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Price per meal</p>
            <p className="text-2xl font-extrabold text-slate-900">
              ₱{meal.price}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to={`/meal/${meal.id}`}
              onClick={() => setSelectedModalMeal(null)}
              className="text-xs font-bold text-slate-600 hover:text-emerald-600 px-3 py-2"
            >
              Full Page View
            </Link>
            <button
              onClick={handleModalAdd}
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

// ==========================================
// CART DRAWER
// ==========================================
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
    macroGoals,
    appSettings,
    user,
    updateUserProfile,
    placeOrder,
  } = useStore();
  const navigate = useNavigate();

  const [fulfillment, setFulfillment] = useState(
    appSettings.defaultFulfillment || 'Local Delivery'
  );
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [addressError, setAddressError] = useState('');

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoFeedback, setPromoFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    setFulfillment(appSettings.defaultFulfillment || 'Local Delivery');
  }, [appSettings.defaultFulfillment]);

  useEffect(() => {
    if (user) {
      setDeliveryAddress(user.address || '');
      setContactPhone(user.phone || '');
    }
  }, [user, isCartOpen]);

  if (!isCartOpen) return null;

  const proteinPct = Math.min(
    100,
    Math.round((cartProtein / (macroGoals.protein || 150)) * 100)
  );
  const caloriePct = Math.min(
    100,
    Math.round((cartCalories / (macroGoals.calories || 2000)) * 100)
  );

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoFeedback({ type: 'error', text: 'Enter a promo code first.' });
      return;
    }
    if (code === 'PROFUEL10') {
      setAppliedPromo({ code: 'PROFUEL10', type: 'percent', value: 0.1 });
      setPromoFeedback({
        type: 'success',
        text: 'PROFUEL10 applied! 10% off your order.',
      });
    } else if (code === 'FIRSTORDER') {
      setAppliedPromo({ code: 'FIRSTORDER', type: 'flat', value: 50 });
      setPromoFeedback({
        type: 'success',
        text: 'FIRSTORDER applied! ₱50 instant discount.',
      });
    } else {
      setAppliedPromo(null);
      setPromoFeedback({
        type: 'error',
        text: 'Invalid code. Try PROFUEL10 or FIRSTORDER.',
      });
    }
  };

  const discountAmount = appliedPromo
    ? appliedPromo.type === 'percent'
      ? Math.round(cartSubtotal * appliedPromo.value)
      : Math.min(cartSubtotal, appliedPromo.value)
    : 0;

  const finalTotal = Math.max(0, cartSubtotal - discountAmount);

  const handleCheckout = () => {
    if (!user) {
      setIsCartOpen(false);
      navigate('/login');
      return;
    }

    if (fulfillment === 'Local Delivery' && !deliveryAddress.trim()) {
      setAddressError('Please enter a delivery address for Local Delivery.');
      return;
    }
    setAddressError('');

    if (fulfillment === 'Local Delivery') {
      updateUserProfile({
        address: deliveryAddress.trim(),
        phone: contactPhone.trim(),
      });
    }

    const order = placeOrder({
      fulfillmentType: fulfillment,
      deliveryAddress: deliveryAddress.trim(),
      contactPhone: contactPhone.trim(),
      promoCode: appliedPromo ? appliedPromo.code : '',
      discountAmount,
      finalTotal,
    });

    if (order) {
      setAppliedPromo(null);
      setPromoInput('');
      setPromoFeedback({ type: '', text: '' });
      navigate('/orders');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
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

        {cart.length > 0 && (
          <div className="bg-emerald-50/90 border-b border-emerald-100 px-5 py-3.5 space-y-2.5">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-emerald-900">
                  Protein: {cartProtein}g / {macroGoals.protein}g goal
                </span>
                <span className="text-emerald-700">{proteinPct}%</span>
              </div>
              <div className="w-full h-2 bg-emerald-200/70 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                  style={{ width: `${proteinPct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-800">
                  Calories: {cartCalories} / {macroGoals.calories} kcal goal
                </span>
                <span className="text-amber-700">{caloriePct}%</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all duration-300"
                  style={{ width: `${caloriePct}%` }}
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600 font-semibold">Your bag is empty</p>
              <p className="text-xs text-slate-400 mt-1">
                Add high-protein meals or build a custom bowl to calculate your macros.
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
                  {item.customSummary && (
                    <p className="text-[11px] text-slate-500 truncate">
                      {item.customSummary}
                    </p>
                  )}
                  <p className="text-xs text-emerald-600 font-medium">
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

        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 space-y-3.5 max-h-[55vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              {['Local Delivery', 'Store Pickup'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setFulfillment(option);
                    setAddressError('');
                  }}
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

            {fulfillment === 'Local Delivery' && (
              <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  Delivery Address
                </label>
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => {
                    setDeliveryAddress(e.target.value);
                    if (addressError) setAddressError('');
                  }}
                  placeholder="House/Unit No., Street, Barangay, City"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
                />
                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="Contact Number (e.g. 0917 123 4567)"
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
                />
                {addressError && (
                  <p className="text-[11px] text-rose-600 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {addressError}
                  </p>
                )}
              </div>
            )}

            <div>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (PROFUEL10)"
                    className="w-full pl-8 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs uppercase focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoFeedback.text && (
                <p
                  className={`text-[11px] font-semibold mt-1.5 ${
                    promoFeedback.type === 'success'
                      ? 'text-emerald-700'
                      : 'text-rose-600'
                  }`}
                >
                  {promoFeedback.text}
                </p>
              )}
            </div>

            <div className="space-y-1 pt-1 border-t border-slate-200 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span>₱{cartSubtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Discount ({appliedPromo.code})</span>
                  <span>-₱{discountAmount}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-base font-extrabold text-slate-900 pt-1">
                <span>Total Amount</span>
                <span>₱{finalTotal}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition cursor-pointer shadow-sm"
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

  const categories = [
    'All',
    'Poultry',
    'Beef',
    'Seafood',
    'Plant-Based',
    'Breakfast',
    'Shakes',
  ];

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
          <div className="mt-5">
            <Link
              to="/builder"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl transition shadow-sm"
            >
              <ChefHat className="w-4 h-4" /> Customize Your Own Bowl
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 w-full md:w-auto shrink-0">
          <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-2xl text-center">
            <p className="text-2xl font-extrabold text-emerald-400">32g–52g</p>
            <p className="text-xs text-slate-400 mt-1">Protein / Meal</p>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-2xl text-center">
            <p className="text-2xl font-extrabold text-emerald-400">100%</p>
            <p className="text-xs text-slate-400 mt-1">Freshly Prepped</p>
          </div>
        </div>
      </div>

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

// ==========================================
// CUSTOM MEAL BUILDER PAGE (/builder) - Multi-Add-On Pricing & Live Macros
// ==========================================
function MealBuilderPage() {
  const { addToCart, setIsCartOpen } = useStore();
  const [selectedProtein, setSelectedProtein] = useState(BUILDER_OPTIONS.proteins[0]);
  const [selectedCarb, setSelectedCarb] = useState(BUILDER_OPTIONS.carbs[0]);
  const [selectedVeggie, setSelectedVeggie] = useState(BUILDER_OPTIONS.veggies[0]);
  const [selectedAddOns, setSelectedAddOns] = useState([BUILDER_OPTIONS.boosters[0]]);
  const [customTitle, setCustomTitle] = useState('');

  const toggleAddOn = (addon) => {
    setSelectedAddOns((prev) => {
      const exists = prev.some((item) => item.id === addon.id);
      if (exists) {
        return prev.filter((item) => item.id !== addon.id);
      }
      return [...prev, addon];
    });
  };

  const addOnsTotals = selectedAddOns.reduce(
    (acc, item) => ({
      protein: acc.protein + item.protein,
      calories: acc.calories + item.calories,
      carbs: acc.carbs + item.carbs,
      fats: acc.fats + item.fats,
      price: acc.price + item.price,
    }),
    { protein: 0, calories: 0, carbs: 0, fats: 0, price: 0 }
  );

  const totalProtein =
    selectedProtein.protein +
    selectedCarb.protein +
    selectedVeggie.protein +
    addOnsTotals.protein;
  const totalCalories =
    selectedProtein.calories +
    selectedCarb.calories +
    selectedVeggie.calories +
    addOnsTotals.calories;
  const totalCarbs =
    selectedProtein.carbs +
    selectedCarb.carbs +
    selectedVeggie.carbs +
    addOnsTotals.carbs;
  const totalFats =
    selectedProtein.fats +
    selectedCarb.fats +
    selectedVeggie.fats +
    addOnsTotals.fats;
  const totalPrice =
    selectedProtein.price +
    selectedCarb.price +
    selectedVeggie.price +
    addOnsTotals.price;

  const handleAddCustomBowl = () => {
    const addOnIds = selectedAddOns.map((a) => a.id).sort().join('-') || 'none';
    const bowlId = `custom-${selectedProtein.id}-${selectedCarb.id}-${selectedVeggie.id}-${addOnIds}`;
    const shortProtein = selectedProtein.name.split(' (')[0];
    const shortCarb = selectedCarb.name.split(' (')[0];
    const addOnNames =
      selectedAddOns.length > 0
        ? selectedAddOns.map((a) => a.name).join(', ')
        : 'No Add-Ons';

    addToCart({
      id: bowlId,
      name: customTitle.trim() || `Custom ${shortProtein} Bowl`,
      customSummary: `${shortCarb} • ${selectedVeggie.name} • ${addOnNames}`,
      category: 'Custom Bowl',
      price: totalPrice,
      protein: totalProtein,
      calories: totalCalories,
      carbs: totalCarbs,
      fats: totalFats,
      image:
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    });
    setIsCartOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full mb-2.5">
            <Sparkles className="w-3.5 h-3.5" /> Real-Time Macro & Price Customizer
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Build Your Own High-Protein Bowl
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
            Pick your base protein, carbs, greens, and stack multiple add-ons—every price and macro updates live.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Protein */}
          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-extrabold text-slate-900">
                1. Choose Your Lean Protein Base
              </h2>
              <span className="text-[11px] font-semibold text-slate-400">
                Base price per bowl
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUILDER_OPTIONS.proteins.map((opt) => {
                const active = selectedProtein.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedProtein(opt)}
                    className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {opt.name}
                      </span>
                      <span className="text-xs font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-lg shrink-0">
                        ₱{opt.price}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1.5">
                      +{opt.protein}g Protein • {opt.calories} kcal • {opt.fats}g Fat
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Complex Carbs */}
          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-extrabold text-slate-900">
                2. Select Complex Carbohydrates
              </h2>
              <span className="text-[11px] font-semibold text-slate-400">
                Carb add-on price
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUILDER_OPTIONS.carbs.map((opt) => {
                const active = selectedCarb.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedCarb(opt)}
                    className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {opt.name}
                      </span>
                      <span className="text-xs font-extrabold bg-slate-200/80 text-slate-800 px-2 py-0.5 rounded-lg shrink-0">
                        {opt.price === 0 ? 'Free (₱0)' : `+₱${opt.price}`}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1.5">
                      +{opt.protein}g Protein • +{opt.carbs}g Carbs • {opt.calories} kcal
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Greens & Veggies */}
          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-extrabold text-slate-900">
                3. Pick Your Greens & Fiber
              </h2>
              <span className="text-[11px] font-semibold text-slate-400">
                Greens add-on price
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUILDER_OPTIONS.veggies.map((opt) => {
                const active = selectedVeggie.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedVeggie(opt)}
                    className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {opt.name}
                      </span>
                      <span className="text-xs font-extrabold bg-slate-200/80 text-slate-800 px-2 py-0.5 rounded-lg shrink-0">
                        +₱{opt.price}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1.5">
                      +{opt.protein}g Protein • +{opt.carbs}g Carbs • {opt.calories} kcal
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Multi-Select Extra Add-Ons */}
          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-extrabold text-slate-900">
                4. Extra Add-Ons & Protein Boosters (Select Multiple)
              </h2>
              <span className="text-[11px] font-semibold text-emerald-700">
                {selectedAddOns.length} selected
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUILDER_OPTIONS.boosters.map((opt) => {
                const active = selectedAddOns.some((item) => item.id === opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleAddOn(opt)}
                    className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        {active && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        )}
                        {opt.name}
                      </span>
                      <span className="text-xs font-extrabold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-lg shrink-0">
                        {opt.price === 0 ? 'Free (₱0)' : `+₱${opt.price}`}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1.5">
                      +{opt.protein}g Protein • +{opt.calories} kcal • +{opt.fats}g Fat
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Live Macro & Itemized Price Receipt Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm sticky top-24 space-y-5">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">
              Live Nutrition & Price Label
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">
              Your Custom Bowl Summary
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl text-center">
              <p className="text-2xl font-extrabold text-emerald-800">
                {totalProtein}g
              </p>
              <p className="text-[11px] font-bold text-emerald-700">Protein</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl text-center">
              <p className="text-2xl font-extrabold text-slate-800">
                {totalCalories}
              </p>
              <p className="text-[11px] font-bold text-slate-500">Calories</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-2xl text-center">
              <p className="text-base font-extrabold text-slate-800">
                {totalCarbs}g
              </p>
              <p className="text-[11px] font-medium text-slate-500">Carbs</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-2xl text-center">
              <p className="text-base font-extrabold text-slate-800">
                {totalFats}g
              </p>
              <p className="text-[11px] font-medium text-slate-500">Fats</p>
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2 text-xs">
            <p className="font-bold text-slate-700">Itemized Bowl Price:</p>
            <div className="flex justify-between gap-2 text-slate-600">
              <span className="truncate">• {selectedProtein.name}</span>
              <span className="font-bold text-slate-800 shrink-0">
                ₱{selectedProtein.price}
              </span>
            </div>
            <div className="flex justify-between gap-2 text-slate-600">
              <span className="truncate">• {selectedCarb.name}</span>
              <span className="font-bold text-slate-800 shrink-0">
                {selectedCarb.price === 0 ? '₱0' : `+₱${selectedCarb.price}`}
              </span>
            </div>
            <div className="flex justify-between gap-2 text-slate-600">
              <span className="truncate">• {selectedVeggie.name}</span>
              <span className="font-bold text-slate-800 shrink-0">
                +₱{selectedVeggie.price}
              </span>
            </div>

            {selectedAddOns.length > 0 && (
              <div className="pt-1.5 border-t border-slate-200 space-y-1.5">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Selected Add-Ons:
                </p>
                {selectedAddOns.map((addon) => (
                  <div
                    key={addon.id}
                    className="flex justify-between gap-2 text-slate-600"
                  >
                    <span className="truncate">+ {addon.name}</span>
                    <span className="font-bold text-amber-800 shrink-0">
                      {addon.price === 0 ? '₱0' : `+₱${addon.price}`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Name Your Bowl (Optional)
            </label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="e.g. Post-Leg Day Power Bowl"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400">Calculated Total</p>
              <p className="text-2xl font-extrabold text-slate-900">
                ₱{totalPrice}
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddCustomBowl}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl text-xs font-bold transition cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" /> Add Custom Bowl
            </button>
          </div>
        </div>
      </div>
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

            {meal.ingredients && (
              <div className="mb-4 text-xs text-slate-600">
                <span className="font-bold text-slate-800">Ingredients: </span>
                {meal.ingredients.join(', ')}
              </div>
            )}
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

// About Us + Nutrition & Kitchen Page (/about)
function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-sm">
        <span className="inline-block bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full mb-3">
          About ProFuel
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Built to Make High-Protein Eating Effortless.
        </h1>
        <p className="text-sm text-slate-300 mt-3 leading-relaxed">
          ProFuel started with a simple goal: take the guesswork, grocery prep, and macro math out of hitting your daily protein targets. Whether you are training for strength, managing weight, or working long shifts, we deliver freshly cooked, portion-weighed meals straight to your door or pickup counter.
        </p>

        <div className="grid grid-cols-3 gap-3 sm:gap-5 mt-6 pt-6 border-t border-slate-800 text-center">
          <div>
            <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">
              100%
            </p>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
              Cooked Fresh Daily
            </p>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">
              ±1g
            </p>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
              Macro Scale Accuracy
            </p>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">
              0g
            </p>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
              Refined Sugars Added
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          Our Nutrition & Kitchen Standards
        </h2>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          We partner with certified sports nutritionists and local kitchens to prepare macro-counted meals that help you stay consistent every week.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-7">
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

// Protected Profile & Saved Delivery Address Page (/profile)
function ProfilePage() {
  const { user, updateUserProfile } = useStore();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [notes, setNotes] = useState(user?.notes || '');
  const [savedBanner, setSavedBanner] = useState(false);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({
      name: name.trim() || user.name,
      phone: phone.trim(),
      address: address.trim(),
      notes: notes.trim(),
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Edit3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              Delivery Profile & Address
            </h1>
            <p className="text-xs text-slate-500">
              Save your default local delivery address for faster checkout.
            </p>
          </div>
        </div>

        {savedBanner && (
          <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Profile & delivery address saved to your account!
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="First Name Last Name"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={user.email}
              disabled
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Mobile Contact Number
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0917 123 4567"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Default Local Delivery Address
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <textarea
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House/Unit No., Street, Subdivision/Barangay, City"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Rider Delivery Notes (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Leave at lobby guardhouse / Blue gate"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition cursor-pointer"
          >
            Save Delivery Profile
          </button>
        </form>
      </div>
    </div>
  );
}

// Protected Route (/settings)
function SettingsPage() {
  const {
    user,
    updateUserProfile,
    darkMode,
    setDarkMode,
    macroGoals,
    setMacroGoals,
    appSettings,
    setAppSettings,
  } = useStore();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [prefsSaved, setPrefsSaved] = useState(false);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const triggerSavedToast = () => {
    setPrefsSaved(true);
    setTimeout(() => setPrefsSaved(false), 2000);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (
      !currentPassword.trim() ||
      !newPassword.trim() ||
      !confirmNewPassword.trim()
    ) {
      setError('Please fill in all password fields.');
      return;
    }

    if (user.password && currentPassword !== user.password) {
      setError('Your current password is incorrect.');
      return;
    }

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    updateUserProfile({ password: newPassword });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setSuccess('Password updated successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="pb-5 border-b border-slate-100">
          <h1 className="text-xl font-extrabold text-slate-900">Settings</h1>
          <p className="text-xs text-slate-500 mt-1">
            Customize appearance, daily macro goals, ordering defaults, and password.
          </p>
        </div>

        {prefsSaved && (
          <div className="mt-4 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Preferences updated!
          </div>
        )}

        {/* 1. Appearance / Night Mode */}
        <div className="py-5 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
              {darkMode ? (
                <Moon className="w-4 h-4 text-emerald-500" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                Night Mode
              </h2>
              <p className="text-xs text-slate-500">
                Switch between light and low-glare dark interface.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={`w-12 h-6 rounded-full p-1 transition cursor-pointer flex items-center shrink-0 ${
              darkMode ? 'bg-emerald-600 justify-end' : 'bg-slate-300 justify-start'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white shadow-xs block" />
          </button>
        </div>

        {/* 2. Daily Macro Goals */}
        <div className="py-5 border-b border-slate-100 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">
                  Daily Macro Goals
                </h2>
                <p className="text-xs text-slate-500">
                  Calculates live protein & calorie progress in your Meal Bag.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {[
                { label: 'Cut', protein: 160, calories: 1800 },
                { label: 'Maintain', protein: 150, calories: 2100 },
                { label: 'Bulk', protein: 185, calories: 2600 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setMacroGoals({
                      protein: preset.protein,
                      calories: preset.calories,
                    });
                    triggerSavedToast();
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 transition cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Daily Protein Target (g)
              </label>
              <input
                type="number"
                min="50"
                max="400"
                value={macroGoals.protein}
                onChange={(e) =>
                  setMacroGoals({
                    ...macroGoals,
                    protein: Math.max(1, Number(e.target.value)),
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Daily Calorie Target (kcal)
              </label>
              <input
                type="number"
                min="1000"
                max="5000"
                step="50"
                value={macroGoals.calories}
                onChange={(e) =>
                  setMacroGoals({
                    ...macroGoals,
                    calories: Math.max(500, Number(e.target.value)),
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* 3. Ordering, Delivery Address & Packaging Preferences */}
        <div className="py-5 border-b border-slate-100 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
              <Leaf className="w-4 h-4 text-emerald-500" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                Ordering & Packaging Preferences
              </h2>
              <p className="text-xs text-slate-500">
                Manage your default delivery address, checkout mode, and utensils.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-700">
                Saved Delivery Address
              </p>
              <p className="text-[11px] text-slate-500 truncate mt-0.5">
                {user.address || 'No default delivery address saved yet'}
              </p>
            </div>
            <Link
              to="/profile"
              className="shrink-0 text-xs font-bold bg-white border border-slate-200 hover:border-emerald-500 text-emerald-600 px-3 py-1.5 rounded-xl transition"
            >
              Edit Address
            </Link>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-bold text-slate-700">
              Default Order Mode
            </span>
            <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold">
              {['Local Delivery', 'Store Pickup'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setAppSettings({ ...appSettings, defaultFulfillment: mode });
                    triggerSavedToast();
                  }}
                  className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                    appSettings.defaultFulfillment === mode
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-slate-700">
                Include Eco-Friendly Bamboo Cutlery
              </p>
              <p className="text-[11px] text-slate-400">
                Turn off if eating at home or the office to reduce waste.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAppSettings({
                  ...appSettings,
                  includeCutlery: !appSettings.includeCutlery,
                });
                triggerSavedToast();
              }}
              className={`w-11 h-6 rounded-full p-1 transition cursor-pointer flex items-center shrink-0 ${
                appSettings.includeCutlery
                  ? 'bg-emerald-600 justify-end'
                  : 'bg-slate-300 justify-start'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs block" />
            </button>
          </div>
        </div>

        {/* 4. Notification Alerts */}
        <div className="py-5 border-b border-slate-100 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
              <Bell className="w-4 h-4 text-emerald-500" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                Notifications
              </h2>
              <p className="text-xs text-slate-500">
                Control order tracking and meal prep reminders.
              </p>
            </div>
          </div>

          {[
            {
              key: 'orderAlerts',
              title: 'Live Order & Delivery Alerts',
              desc: 'Notify when meals move from Preparing to Out for Delivery.',
            },
            {
              key: 'macroReminders',
              title: 'Daily Meal Prep & Protein Reminders',
              desc: 'Evening reminder to schedule next-day high-protein meals.',
            },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs font-bold text-slate-700">{item.title}</p>
                <p className="text-[11px] text-slate-400">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAppSettings({
                    ...appSettings,
                    [item.key]: !appSettings[item.key],
                  });
                  triggerSavedToast();
                }}
                className={`w-11 h-6 rounded-full p-1 transition cursor-pointer flex items-center shrink-0 ${
                  appSettings[item.key]
                    ? 'bg-emerald-600 justify-end'
                    : 'bg-slate-300 justify-start'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-white shadow-xs block" />
              </button>
            </div>
          ))}
        </div>

        {/* 5. Security / Change Password */}
        <div className="pt-6">
          <h2 className="text-sm font-extrabold text-slate-900 mb-1">
            Security & Password
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Signed in as{' '}
            <span className="font-semibold text-slate-700">{user.email}</span>
          </p>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {success}
            </div>
          )}

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition cursor-pointer"
            >
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Protected Route (/orders)
function OrdersPage() {
  const { user, orders, advanceOrderStatus, reorderItems } = useStore();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const statusBadgeStyle = (status) => {
    if (status === 'Delivered') return 'bg-emerald-100 text-emerald-800';
    if (status === 'Out for Delivery') return 'bg-amber-100 text-amber-800';
    return 'bg-sky-100 text-sky-800';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Order History
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Signed in as {user.name} ({user.email})
          </p>
        </div>
        <Link
          to="/profile"
          className="inline-flex items-center gap-1.5 text-xs font-bold bg-white border border-slate-200 hover:border-emerald-500 text-slate-700 px-3.5 py-2 rounded-xl transition"
        >
          <MapPin className="w-3.5 h-3.5 text-emerald-600" />
          Manage Delivery Address
        </Link>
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
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusBadgeStyle(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              {order.fulfillmentType === 'Local Delivery' &&
                order.deliveryAddress && (
                  <div className="mt-3 bg-slate-50 px-3 py-2 rounded-xl text-xs text-slate-600 flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      <strong>Deliver to:</strong> {order.deliveryAddress}
                      {order.contactPhone ? ` (${order.contactPhone})` : ''}
                    </span>
                  </div>
                )}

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
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-xs text-emerald-600 font-semibold pt-1">
                    <span>Promo Applied ({order.promoCode})</span>
                    <span>-₱{order.discountAmount}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-bold text-emerald-600">
                  Total Macros: {order.totalProtein}g Protein •{' '}
                  {order.totalCalories} kcal
                </span>

                <div className="flex items-center gap-2.5">
                  {order.status !== 'Delivered' && (
                    <button
                      type="button"
                      onClick={() => advanceOrderStatus(order.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold transition cursor-pointer"
                    >
                      <FastForward className="w-3.5 h-3.5" />
                      Simulate Next Status
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => reorderItems(order.items)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 font-bold transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reorder
                  </button>

                  <span className="text-sm font-extrabold text-slate-900 ml-1">
                    Paid: ₱{order.totalPrice}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Sign In / Sign Up Page
function LoginPage() {
  const { login, user } = useStore();
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(true);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
    if (isSignUp && password !== confirmPassword) {
      setError('Passwords do not match. Please confirm your password.');
      return;
    }
    setError('');
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 400));
    login({
      name: name.trim() || email.split('@')[0],
      email: email.trim(),
      password: password.trim(),
      address: '',
      phone: '',
    });
    setSubmitting(false);
    navigate('/');
  };

  const handleDummyReset = (e) => {
    e.preventDefault();
    if (!resetEmail.trim()) return;
    setResetSent(true);
  };

  const handleQuickDemoLogin = () => {
    login({
      name: 'Alex Reyes',
      email: 'alex.reyes@profuel.ph',
      password: 'password123',
      phone: '0917 884 2210',
      address: 'Unit 4B Oakridge Residences, Dasmariñas, Cavite',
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
            {isSignUp ? 'Create your ProFuel Account' : 'Sign in to ProFuel'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Access checkout, save delivery addresses, and track your meal orders.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl mb-5 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(true);
              setShowForgotModal(false);
              setError('');
            }}
            className={`py-2 rounded-lg transition cursor-pointer ${
              isSignUp
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSignUp(false);
              setShowForgotModal(false);
              setError('');
            }}
            className={`py-2 rounded-lg transition cursor-pointer ${
              !isSignUp
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign In
          </button>
        </div>

        {showForgotModal ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-900">
                Reset Password (Demo)
              </h2>
              <button
                type="button"
                onClick={() => {
                  setShowForgotModal(false);
                  setResetSent(false);
                }}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Back to Sign In
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Enter your account email and we will simulate sending a password reset link.
            </p>
            {resetSent ? (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 space-y-2">
                <p className="font-bold">
                  Demo reset link sent to {resetEmail}!
                </p>
                <p>
                  Since this is a frontend demo without an email server, you can sign in right away using any password or the Quick Demo Account below.
                </p>
              </div>
            ) : (
              <form onSubmit={handleDummyReset} className="space-y-3">
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition cursor-pointer"
                >
                  Send Demo Reset Link
                </button>
              </form>
            )}
          </div>
        ) : (
          <>
            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="First Name Last Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              )}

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
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700">
                    Password
                  </label>
                  {!isSignUp && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowForgotModal(true);
                        setResetEmail(email);
                        setError('');
                      }}
                      className="text-[11px] font-bold text-emerald-600 hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              {isSignUp && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition cursor-pointer"
              >
                {submitting
                  ? 'Please wait...'
                  : isSignUp
                  ? 'Create Account'
                  : 'Sign In'}
              </button>
            </form>
          </>
        )}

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
// 5. MAIN APP SHELL (With Night Mode Support)
// ==========================================
function AppShell() {
  const { darkMode } = useStore();

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
        darkMode
          ? 'bg-slate-950 text-slate-100 [&_.bg-white]:bg-slate-900 [&_.bg-slate-50]:bg-slate-800/80 [&_.bg-slate-100]:bg-slate-800 [&_.text-slate-900]:text-white [&_.text-slate-800]:text-slate-100 [&_.text-slate-700]:text-slate-200 [&_.text-slate-600]:text-slate-300 [&_.border-slate-200]:border-slate-800 [&_.border-slate-100]:border-slate-800'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      <Header />
      <CartDrawer />
      <MealDetailModal />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/builder" element={<MealBuilderPage />} />
          <Route path="/meal/:id" element={<MealDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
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
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </StoreProvider>
  );
}