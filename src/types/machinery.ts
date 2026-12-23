export interface MachineryItem {
  _id: string;
  unitCode?: string;
  unitCountBadge?: string;
  name: string;
  machineName: string;
  pressName?: string;
  alt?: string;
  fileName?: string;
  capacity: string;
  outputLine?: string;
  description?: string;
  technicalSpecs: string[];
  imageUrl?: string;
  placeholderImageUrl?: string;
  has1200?: boolean;
  accentColor?: "#00B7EB" | "#E30066" | "#FFD700";
}
