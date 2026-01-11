import { useState, useMemo, useCallback } from 'react';
import { tagCategories } from '@/data/tags';

export function usePromptBuilder() {
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');

  const toggleTag = useCallback((tag: string) => {
    setSelectedTags(prev => {
      const newSet = new Set(prev);
      if (newSet.has(tag)) {
        newSet.delete(tag);
      } else {
        newSet.add(tag);
      }
      return newSet;
    });
  }, []);

  const clearAll = useCallback(() => {
    setSelectedTags(new Set());
  }, []);

  const yamlOutput = useMemo(() => {
    if (selectedTags.size === 0) return '';
    
    const lines: string[] = [];
    
    tagCategories.forEach(category => {
      const selectedInCategory = category.tags.filter(tag => selectedTags.has(tag));
      if (selectedInCategory.length > 0) {
        lines.push(`${category.name}:`);
        selectedInCategory.forEach(tag => {
          lines.push(`  - ${tag}`);
        });
      }
    });
    
    return lines.join('\n');
  }, [selectedTags]);

  const promptOutput = useMemo(() => {
    return Array.from(selectedTags).join(', ');
  }, [selectedTags]);

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return tagCategories;
    
    const query = searchQuery.toLowerCase();
    return tagCategories.map(category => ({
      ...category,
      tags: category.tags.filter(tag => 
        tag.toLowerCase().includes(query)
      )
    })).filter(category => category.tags.length > 0);
  }, [searchQuery]);

  return {
    selectedTags,
    toggleTag,
    clearAll,
    yamlOutput,
    promptOutput,
    searchQuery,
    setSearchQuery,
    filteredCategories
  };
}
