export type Category = {
  id: string;
  _id: string;
  name: string;
  media?: string[];
  description?: string;
  leaf?: boolean;
  level?: number;
  disabled?: boolean;
  hasVariants?: boolean;
  categoryId?: number;
};

export interface CategoryHierarchy {
  name: string;
  children?: CategoryHierarchy[];
  _id: string;
  description?: string;
  categoryId?: number;
}

export type Variant = {
  _id: string;
  name: string;
  type: 'select' | 'text' | 'number' | string;
  options?: string[];
  isRequired: boolean;
  displayOrder: number;
};
