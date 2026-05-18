import { Search } from 'lucide-react';

const TABS = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack'];

export default function FilterBar({ search, setSearch, activeFilter, setActiveFilter }) {
  return (
    <div className="filter-bar">
      <div className="search-wrapper">
        <Search size={16} className="search-icon" />
        <input
          id="search-meals"
          className="search-input"
          type="text"
          placeholder="Search meals..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="filter-tabs">
        {TABS.map(tab => (
          <button
            key={tab}
            id={`filter-${tab.toLowerCase()}`}
            className={`filter-tab ${activeFilter === tab ? 'active' : ''}`}
            onClick={() => setActiveFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
