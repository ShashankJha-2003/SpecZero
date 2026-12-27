import { useEffect, useState } from 'react';
import { SearchInput } from '@/components/forms/SearchInput';
import { useDebounce } from '@/hooks/useDebounce';

export function CatalogueSearchBar({ value = '', onChangeSearch, className = '' }) {
  const [inputValue, setInputValue] = useState(value);
  const debouncedValue = useDebounce(inputValue, 280);

  // Sync external URL changes (e.g. Clear All or Navbar search) back into input
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Propagate debounced query changes to URL state
  useEffect(() => {
    if (debouncedValue.trim() !== String(value || '').trim()) {
      onChangeSearch?.(debouncedValue);
    }
  }, [debouncedValue, value, onChangeSearch]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onChangeSearch?.(inputValue);
  };

  const handleClear = () => {
    setInputValue('');
    onChangeSearch?.('');
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={className}>
      <SearchInput
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        onClear={handleClear}
        placeholder="Search by name, brand, model, category, or specs (e.g. ThinkPad, RTX, 16GB, QHD)..."
        size="md"
      />
    </form>
  );
}
