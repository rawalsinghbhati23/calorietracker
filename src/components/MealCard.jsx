import { Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';

const EMOJIS = {
  Breakfast: '🌅',
  Lunch: '☀️',
  Dinner: '🌙',
  Snack: '🍿',
};

export default function MealCard({ meal, onDelete, onEdit, index }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = () => {
    setDeleting(true);
    setTimeout(() => onDelete(meal.id), 300);
  };

  return (
    <div
      className={`meal-card ${deleting ? 'deleting' : ''}`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className={`meal-type-badge ${meal.mealType.toLowerCase()}`}>
        {EMOJIS[meal.mealType] || '🍽️'}
      </div>
      <div className="meal-info">
        <div className="meal-name">{meal.food}</div>
        <div className="meal-meta">
          <span className="meal-type-label">{meal.mealType}</span>
        </div>
      </div>
      <div className="meal-calories">
        {meal.calories}<span>kcal</span>
      </div>
      <div className="meal-actions">
        <button
          className="meal-action-btn edit"
          onClick={() => onEdit(meal)}
          aria-label={`Edit ${meal.food}`}
          title="Edit"
        >
          <Pencil size={15} />
        </button>
        <button
          className="meal-action-btn delete"
          onClick={handleDelete}
          aria-label={`Delete ${meal.food}`}
          title="Delete"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
