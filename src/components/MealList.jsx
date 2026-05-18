import { UtensilsCrossed } from 'lucide-react';
import MealCard from './MealCard';

export default function MealList({ meals, onDelete, onEdit }) {
  if (meals.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <UtensilsCrossed size={28} />
        </div>
        <h3>No meals found</h3>
        <p>Start tracking your nutrition by adding your first meal using the form.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="meal-list-header">
        <h2 className="meal-list-title">
          <UtensilsCrossed size={18} />
          Your Meals
        </h2>
        <span className="meal-count">{meals.length} meal{meals.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="meal-list">
        {meals.map((meal, i) => (
          <MealCard
            key={meal.id}
            meal={meal}
            index={i}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}
