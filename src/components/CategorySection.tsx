import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TagButton } from './TagButton';
import { cn } from '@/lib/utils';

interface CategorySectionProps {
  name: string;
  nameJa: string;
  tags: string[];
  selectedTags: Set<string>;
  onToggleTag: (tag: string) => void;
}

export function CategorySection({ 
  name, 
  nameJa, 
  tags, 
  selectedTags, 
  onToggleTag 
}: CategorySectionProps) {
  const [isOpen, setIsOpen] = useState(true);
  const selectedCount = tags.filter(tag => selectedTags.has(tag)).length;

  return (
    <div className="category-section">
      <button 
        className="category-header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="category-title">
          <span className="category-name">{name}</span>
          <span className="category-name-ja">{nameJa}</span>
          {selectedCount > 0 && (
            <span className="category-count">{selectedCount}</span>
          )}
        </div>
        <ChevronDown 
          className={cn(
            "category-chevron",
            isOpen && "category-chevron-open"
          )} 
        />
      </button>
      
      <div className={cn("category-content", isOpen && "category-content-open")}>
        <div className="tag-grid">
          {tags.map(tag => (
            <TagButton
              key={tag}
              tag={tag}
              isSelected={selectedTags.has(tag)}
              onClick={() => onToggleTag(tag)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
