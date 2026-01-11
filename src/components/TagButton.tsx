import { cn } from '@/lib/utils';

interface TagButtonProps {
  tag: string;
  isSelected: boolean;
  onClick: () => void;
}

export function TagButton({ tag, isSelected, onClick }: TagButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "tag-button",
        isSelected && "tag-button-active"
      )}
    >
      {tag}
    </button>
  );
}
