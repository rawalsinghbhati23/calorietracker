import { PieChart as PieChartIcon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = {
  Breakfast: '#f59e0b',
  Lunch: '#10b981',
  Dinner: '#8b5cf6',
  Snack: '#ec4899',
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(18,18,26,0.95)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '8px',
        padding: '8px 12px',
        fontSize: '13px',
        color: '#f0f0f5',
        boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
      }}>
        <div style={{ fontWeight: 600 }}>{payload[0].name}</div>
        <div style={{ color: payload[0].payload.fill }}>{payload[0].value} kcal</div>
      </div>
    );
  }
  return null;
};

export default function Charts({ meals }) {
  const dataByType = Object.entries(
    meals.reduce((acc, m) => {
      acc[m.mealType] = (acc[m.mealType] || 0) + m.calories;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value, fill: COLORS[name] || '#6b7280' }));

  if (meals.length === 0) {
    return (
      <div className="chart-card">
        <h3 className="chart-title">
          <PieChartIcon size={16} />
          Calories by Meal Type
        </h3>
        <div className="chart-empty">Add meals to see the breakdown</div>
      </div>
    );
  }

  return (
    <div className="chart-card">
      <h3 className="chart-title">
        <PieChartIcon size={16} />
        Calories by Meal Type
      </h3>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={dataByType}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
              animationBegin={0}
              animationDuration={800}
            >
              {dataByType.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span style={{ color: '#8b8b9e', fontSize: '12px' }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
