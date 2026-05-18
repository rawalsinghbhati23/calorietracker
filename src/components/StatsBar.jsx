import { Flame, UtensilsCrossed, TrendingUp, Target, Coffee, Sun, Moon as MoonIcon, Cookie } from 'lucide-react';

const MEAL_ICONS = {
  Breakfast: Coffee,
  Lunch: Sun,
  Dinner: MoonIcon,
  Snack: Cookie,
};

const MEAL_COLORS = {
  Breakfast: '#f59e0b',
  Lunch: '#10b981',
  Dinner: '#8b5cf6',
  Snack: '#ec4899',
};

function ProgressRing({ value, max, color, size = 44, strokeWidth = 4 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = max > 0 ? Math.min(value / max, 1) : 0;
  const offset = circumference * (1 - pct);

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--border-subtle)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
      />
    </svg>
  );
}

export default function StatsBar({ dayMeals, allMeals, recommended, mealRecommendations, profile }) {
  const dayCalories = dayMeals.reduce((sum, m) => sum + m.calories, 0);
  const dayMealCount = dayMeals.length;
  const avgPerMeal = dayMealCount > 0 ? Math.round(dayCalories / dayMealCount) : 0;
  const totalAllTime = allMeals.reduce((sum, m) => sum + m.calories, 0);

  // Per-meal-type consumed today
  const consumedByType = dayMeals.reduce((acc, m) => {
    acc[m.mealType] = (acc[m.mealType] || 0) + m.calories;
    return acc;
  }, {});

  const pct = recommended > 0 ? Math.round((dayCalories / recommended) * 100) : 0;
  const isOver = dayCalories > recommended && recommended > 0;

  return (
    <div className="stats-section">
      {/* Main stats row */}
      <div className="stats-bar">
        <div className="stat-card highlight-card">
          <div className="stat-ring-wrapper">
            <ProgressRing value={dayCalories} max={recommended} color={isOver ? '#ef4444' : '#8b5cf6'} size={56} strokeWidth={5} />
            <span className="stat-ring-pct">{pct}%</span>
          </div>
          <div className="stat-info">
            <span className="stat-label">Today's Calories</span>
            <span className="stat-value">
              {dayCalories.toLocaleString()}
              {recommended > 0 && <span className="stat-recommended"> / {recommended.toLocaleString()}</span>}
            </span>
            {recommended > 0 && (
              <span className={`stat-badge ${isOver ? 'over' : 'under'}`}>
                {isOver ? `${dayCalories - recommended} over` : `${recommended - dayCalories} remaining`}
              </span>
            )}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon meals">
            <UtensilsCrossed size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Meals Today</span>
            <span className="stat-value">{dayMealCount}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon average">
            <TrendingUp size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Avg per Meal</span>
            <span className="stat-value">{avgPerMeal}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon calories">
            <Flame size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-label">All-Time Total</span>
            <span className="stat-value">{totalAllTime.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Per-meal-type recommendations */}
      {profile && mealRecommendations && (
        <div className="meal-standards">
          <h3 className="meal-standards-title">
            <Target size={16} />
            Recommended vs Consumed
            <span className="meal-standards-age">Age {profile.age} · {profile.gender === 'male' ? 'Male' : 'Female'}</span>
          </h3>
          <div className="meal-standards-grid">
            {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map(type => {
              const Icon = MEAL_ICONS[type];
              const rec = mealRecommendations[type];
              const consumed = consumedByType[type] || 0;
              const mealPct = rec > 0 ? Math.min(Math.round((consumed / rec) * 100), 100) : 0;
              const mealOver = consumed > rec;
              return (
                <div key={type} className="meal-standard-card">
                  <div className="meal-standard-header">
                    <Icon size={14} style={{ color: MEAL_COLORS[type] }} />
                    <span className="meal-standard-type">{type}</span>
                  </div>
                  <div className="meal-standard-bar-wrapper">
                    <div className="meal-standard-bar-bg">
                      <div
                        className={`meal-standard-bar-fill ${mealOver ? 'over' : ''}`}
                        style={{
                          width: `${mealPct}%`,
                          background: mealOver ? '#ef4444' : MEAL_COLORS[type],
                        }}
                      />
                    </div>
                  </div>
                  <div className="meal-standard-values">
                    <span className="meal-standard-consumed">{consumed}</span>
                    <span className="meal-standard-sep">/</span>
                    <span className="meal-standard-rec">{rec} kcal</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
