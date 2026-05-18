import { useState, useEffect, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import AddMealForm from './components/AddMealForm';
import FilterBar from './components/FilterBar';
import MealList from './components/MealList';
import Charts from './components/Charts';
import DaySelector, { isSameDay } from './components/DaySelector';
import ProfileSetup from './components/ProfileSetup';
import { getDailyRecommendation, getMealRecommendations } from './utils/calorieStandards';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

const STORAGE_KEY = 'calorietracker_meals';
const THEME_KEY = 'calorietracker_theme';
const PROFILE_KEY = 'calorietracker_profile';

function loadData(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [meals, setMeals] = useState(() => loadData(STORAGE_KEY, []));
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'dark');
  const [profile, setProfile] = useState(() => loadData(PROFILE_KEY, null));
  const [showProfile, setShowProfile] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [editingMeal, setEditingMeal] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Persist meals
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(meals)); }, [meals]);

  // Persist & apply theme
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Persist profile
  useEffect(() => {
    if (profile) localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  // Show profile setup on first visit
  useEffect(() => {
    if (!profile) setShowProfile(true);
  }, [profile]);

  // Toast helper
  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  // CRUD
  const handleAdd = (meal) => {
    // Tag meal with the selected date (not just now)
    const dateStr = selectedDate.toISOString().split('T')[0];
    setMeals(prev => [{ ...meal, date: dateStr }, ...prev]);
    addToast(`${meal.food} added!`, 'success');
  };

  const handleUpdate = (updated) => {
    setMeals(prev => prev.map(m => m.id === updated.id ? updated : m));
    setEditingMeal(null);
    addToast(`${updated.food} updated!`, 'info');
  };

  const handleDelete = (id) => {
    const meal = meals.find(m => m.id === id);
    setMeals(prev => prev.filter(m => m.id !== id));
    if (editingMeal && editingMeal.id === id) setEditingMeal(null);
    addToast(`${meal?.food || 'Meal'} deleted`, 'error');
  };

  const handleEdit = (meal) => {
    setEditingMeal(meal);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => setEditingMeal(null);

  const handleSaveProfile = (p) => {
    setProfile(p);
    setShowProfile(false);
    addToast('Profile saved!', 'success');
  };

  // Day filtering: match by date string
  const selectedDateStr = selectedDate.toISOString().split('T')[0];

  const dayMeals = meals.filter(m => {
    // Support legacy meals without date field
    const mealDate = m.date || (m.createdAt ? m.createdAt.split('T')[0] : null);
    return mealDate === selectedDateStr;
  });

  // Apply search & type filter on day meals
  const filteredMeals = dayMeals.filter(m => {
    const matchesSearch = m.food.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = activeFilter === 'All' || m.mealType === activeFilter;
    return matchesSearch && matchesFilter;
  });

  // Calorie recommendations
  const recommended = profile ? getDailyRecommendation(profile.age, profile.gender) : 0;
  const mealRecs = profile ? getMealRecommendations(profile.age, profile.gender) : null;

  const ToastIcon = ({ type }) => {
    if (type === 'success') return <CheckCircle size={16} />;
    if (type === 'error') return <AlertCircle size={16} />;
    return <Info size={16} />;
  };

  return (
    <div className="app">
      <Header
        theme={theme}
        setTheme={setTheme}
        profile={profile}
        onOpenProfile={() => setShowProfile(true)}
      />
      <div className="app-container">
        <DaySelector selectedDate={selectedDate} onDateChange={setSelectedDate} />
        <StatsBar
          dayMeals={dayMeals}
          allMeals={meals}
          recommended={recommended}
          mealRecommendations={mealRecs}
          profile={profile}
        />
        <div className="main-layout">
          <aside className="sidebar">
            <AddMealForm
              onAdd={handleAdd}
              editingMeal={editingMeal}
              onUpdate={handleUpdate}
              onCancelEdit={handleCancelEdit}
            />
            <Charts meals={dayMeals} allMeals={meals} />
          </aside>
          <main>
            <FilterBar
              search={search}
              setSearch={setSearch}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
            />
            <MealList
              meals={filteredMeals}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </main>
        </div>
      </div>

      {/* Profile Modal */}
      {showProfile && (
        <ProfileSetup
          profile={profile}
          onSave={handleSaveProfile}
          onClose={() => profile && setShowProfile(false)}
        />
      )}

      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div className="toast-container">
          {toasts.map(toast => (
            <div key={toast.id} className={`toast ${toast.type}`}>
              <span className={`toast-icon ${toast.type}`}>
                <ToastIcon type={toast.type} />
              </span>
              <span className="toast-message">{toast.message}</span>
              <button className="toast-close" onClick={() => removeToast(toast.id)}>
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
