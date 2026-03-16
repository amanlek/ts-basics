import { useState } from "react";
import FilterButtons from "../components/FilterButtons";

/*
SMART COMPONENT

Responsibilities:
• Manage filter state
• Handle filter change logic
• Pass state and callbacks to dumb component
*/

const FilterContainer = () => {

  const [filter, setFilter] = useState<string>("all");

  const handleFilterChange = (type: string) => {
    setFilter(type);
  };

  return (
    <FilterButtons
      currentFilter={filter}
      onFilterChange={handleFilterChange}
    />
  );
};

export default FilterContainer;