
export default function RegionFilter({ selectedRegion, onRegionChange }) {
  return (
    <div className="region-filter">
      <h3>Filter by Region</h3>

      <select
        value={selectedRegion}
        onChange={(event) => onRegionChange(event.target.value)}
      >
        <option value="All">All</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Middle East">Middle East</option>
      </select>
    </div>
  );
}


