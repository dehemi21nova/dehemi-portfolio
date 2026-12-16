import { Button } from "@/components/ui/button";

interface ProjectFiltersProps {
  categories: readonly string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function ProjectFilters({
  categories,
  selectedCategory,
  onCategoryChange,
}: ProjectFiltersProps) {
  const filters = [
    { label: "All Projects", value: "all" },
    ...categories.map((category) => ({
      label: category,
      value: category,
    })),
  ];

  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap justify-center gap-2.5"
    >
      {filters.map((filter) => {
        const isSelected = selectedCategory === filter.value;

        return (
          <Button
            key={filter.value}
            type="button"
            variant={isSelected ? "primary" : "outline"}
            size="sm"
            aria-pressed={isSelected}
            onClick={() => onCategoryChange(filter.value)}
            className="whitespace-nowrap"
          >
            {filter.label}
          </Button>
        );
      })}
    </div>
  );
}