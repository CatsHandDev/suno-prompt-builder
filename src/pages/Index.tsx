import { Music } from 'lucide-react';
import { SelectorPanel } from '@/components/SelectorPanel';
import { OutputPanel } from '@/components/OutputPanel';
import { usePromptBuilder } from '@/hooks/usePromptBuilder';

const Index = () => {
  const {
    selectedTags,
    toggleTag,
    clearAll,
    yamlOutput,
    promptOutput,
    searchQuery,
    setSearchQuery,
    filteredCategories
  } = usePromptBuilder();

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-logo">
          <div className="app-logo-icon">
            <Music size={18} />
          </div>
          <div>
            <h1 className="app-title">Suno Prompt Builder</h1>
            <p className="app-subtitle">Style of Music Generator</p>
          </div>
        </div>
      </header>

      <main className="main-content">
        <SelectorPanel
          categories={filteredCategories}
          selectedTags={selectedTags}
          onToggleTag={toggleTag}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <OutputPanel
          yamlOutput={yamlOutput}
          promptOutput={promptOutput}
          onClear={clearAll}
          selectedCount={selectedTags.size}
        />
      </main>
    </div>
  );
};

export default Index;
