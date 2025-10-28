export interface CategoryStyleConfig {
  isSelected: boolean;
  isFavorite: boolean;
}

export function getCategoryButtonClasses(config: CategoryStyleConfig): string {
  const { isSelected } = config;

  return isSelected
    ? "bg-surface text-primary border-primary"
    : "bg-primary text-surface border-primary";
}

export function getCategoryStarClasses(config: CategoryStyleConfig): string {
  const { isSelected, isFavorite } = config;

  const stroke = isSelected ? "stroke-primary" : "stroke-accent";

  let fill: string;
  if (isFavorite) {
    fill = isSelected ? "fill-primary" : "fill-accent";
  } else {
    fill = isSelected ? "fill-surface" : "fill-primary";
  }

  return `${stroke} ${fill}`;
}
