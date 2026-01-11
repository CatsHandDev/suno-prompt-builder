import { SearchBar } from './SearchBar';
import { CategorySection } from './CategorySection';
import type { TagCategory } from '@/data/tags';

interface SelectorPanelProps {
  categories: TagCategory[];
  selectedTags: Set<string>;
  onToggleTag: (tag: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function SelectorPanel({
  categories,
  selectedTags,
  onToggleTag,
  searchQuery,
  onSearchChange
}: SelectorPanelProps) {
  return (
    <div className="selector-panel">
      <div className="selector-header">
        <h2 className="selector-title">Tags</h2>
        <SearchBar value={searchQuery} onChange={onSearchChange} />
      </div>
      
      <div className="selector-content">
        {categories.length === 0 ? (
          <div className="no-results">
            検索結果がありません
          </div>
        ) : (
          categories.map(category => (
            <CategorySection
              key={category.id}
              name={category.name}
              nameJa={category.nameJa}
              tags={category.tags}
              selectedTags={selectedTags}
              onToggleTag={onToggleTag}
            />
          ))
        )}
      </div>
    </div>
  );
}
