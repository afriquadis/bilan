import React, { memo } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface SearchSuggestionProps {
  suggestion: string;
  onSelect: (suggestion: string) => void;
}

const SearchSuggestion = memo(({ suggestion, onSelect }: SearchSuggestionProps) => {
  return (
    <button
      onClick={() => onSelect(suggestion)}
      className="text-left px-4 py-3 hover:bg-neutral-50 rounded-lg transition-colors duration-200 flex items-center space-x-3 group"
    >
      <MagnifyingGlassIcon className="w-4 h-4 text-neutral-400 group-hover:text-primary-500 transition-colors" />
      <span className="text-neutral-700 group-hover:text-primary-600 transition-colors">{suggestion}</span>
    </button>
  );
});

SearchSuggestion.displayName = 'SearchSuggestion';

export default SearchSuggestion;
