import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchInput } from '@/components/forms/SearchInput';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

export function SearchBar({
  defaultValue = '',
  placeholder = 'Search ThinkPad, RTX GPU, DDR4 RAM...',
  onSearch,
  size = 'sm',
  className = '',
}) {
  const [query, setQuery] = useState(defaultValue);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (onSearch) {
      onSearch(trimmed);
      return;
    }
    navigate(trimmed ? `${ROUTES.PRODUCTS}?q=${encodeURIComponent(trimmed)}` : ROUTES.PRODUCTS);
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn('w-full', className)}
    >
      <SearchInput
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onClear={() => setQuery('')}
        placeholder={placeholder}
        size={size}
      />
    </form>
  );
}
