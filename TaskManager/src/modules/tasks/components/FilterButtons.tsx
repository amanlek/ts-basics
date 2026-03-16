interface FilterButtonsProps {
  currentFilter: string;
  onFilterChange: (filter: string) => void;
}

/*
DUMB COMPONENT

Responsibilities:
• Render filter buttons UI
• Receive filter state via props
• Call callback when user clicks
• No business logic
*/

const FilterButtons = ({ currentFilter, onFilterChange }: FilterButtonsProps) => {

  return (
    <div style={{ margin: "10px 0" }}>

      <button
        onClick={() => onFilterChange("all")}
        disabled={currentFilter === "all"}
      >
        All
      </button>

      <button
        onClick={() => onFilterChange("completed")}
        disabled={currentFilter === "completed"}
      >
        Completed
      </button>

      <button
        onClick={() => onFilterChange("pending")}
        disabled={currentFilter === "pending"}
      >
        Pending
      </button>

    </div>
  );

};

export default FilterButtons;