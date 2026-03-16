import { Input } from "antd";

interface SearchBarProps {
  onSearch: (value: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  return (
    <Input
      placeholder="Search users..."
      onChange={(e) => onSearch(e.target.value)}
      style={{ marginBottom: 20, maxWidth: 300 }}
    />
  );
};

export default SearchBar;