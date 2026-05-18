import { useState, useEffect } from 'react';
import { Plus, Save, X } from 'lucide-react';

const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

export default function AddMealForm({ onAdd, editingMeal, onUpdate, onCancelEdit }) {
  const [food, setFood] = useState('');
  const [calories, setCalories] = useState('');
  const [mealType, setMealType] = useState('Breakfast');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingMeal) {
      setFood(editingMeal.food);
      setCalories(String(editingMeal.calories));
      setMealType(editingMeal.mealType);
      setErrors({});
    }
  }, [editingMeal]);

  const validate = () => {
    const errs = {};
    if (!food.trim()) errs.food = 'Food name is required';
    if (!calories || Number(calories) <= 0) errs.calories = 'Enter a valid calorie amount';
    if (!mealType) errs.mealType = 'Select a meal type';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const meal = {
      food: food.trim(),
      calories: Number(calories),
      mealType,
    };

    if (editingMeal) {
      onUpdate({ ...meal, id: editingMeal.id, createdAt: editingMeal.createdAt });
    } else {
      onAdd({ ...meal, id: Date.now(), createdAt: new Date().toISOString() });
    }

    setFood('');
    setCalories('');
    setMealType('Breakfast');
    setErrors({});
  };

  const handleCancel = () => {
    setFood('');
    setCalories('');
    setMealType('Breakfast');
    setErrors({});
    onCancelEdit();
  };

  return (
    <div className="form-card">
      <h2 className="form-title">
        {editingMeal ? <Save size={18} /> : <Plus size={18} />}
        {editingMeal ? 'Edit Meal' : 'Add Meal'}
      </h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label" htmlFor="food-input">Food Name</label>
          <input
            id="food-input"
            className="form-input"
            type="text"
            placeholder="e.g. Banana, Grilled Chicken..."
            value={food}
            onChange={e => setFood(e.target.value)}
            autoComplete="off"
          />
          {errors.food && <div className="form-error">{errors.food}</div>}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="calories-input">Calories</label>
          <input
            id="calories-input"
            className="form-input"
            type="number"
            placeholder="e.g. 120"
            min="1"
            value={calories}
            onChange={e => setCalories(e.target.value)}
          />
          {errors.calories && <div className="form-error">{errors.calories}</div>}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="mealtype-select">Meal Type</label>
          <select
            id="mealtype-select"
            className="form-select"
            value={mealType}
            onChange={e => setMealType(e.target.value)}
          >
            {MEAL_TYPES.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.mealType && <div className="form-error">{errors.mealType}</div>}
        </div>
        <button id="submit-meal-btn" type="submit" className={`form-btn ${editingMeal ? 'editing' : ''}`}>
          {editingMeal ? <><Save size={16} /> Update Meal</> : <><Plus size={16} /> Add Meal</>}
        </button>
        {editingMeal && (
          <button type="button" className="form-btn-cancel" onClick={handleCancel}>
            <X size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} /> Cancel
          </button>
        )}
      </form>
    </div>
  );
}
