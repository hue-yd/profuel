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

// Protected Route (/settings) - Night Mode, Macro Goals, Relocated Address Row, Notifications & Password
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

          {/* Relocated Saved Delivery Address Row */}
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

// Protected Route (/orders) with Live Status Simulation & One-Click Reorder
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

// Sign In / Sign Up Page with "First Name Last Name", Confirm Password & Dummy Forgot Password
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