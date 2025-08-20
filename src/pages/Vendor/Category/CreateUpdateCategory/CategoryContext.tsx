import React, { createContext, useContext, ReactNode } from 'react';
import { useCategoryNavigation, Category } from './categoryHooks';

interface CategoryContextProps {
  path: Category[];
  currentCategories: Category[];
  handleNext: (category: Category) => void;
  handleBreadcrumbClick: (index: number) => void;
  resetToRoot: () => void;
  selectedCategory?: Category | null;
  resetCategory?: () => void;
}

// Create context
const CategoryContext = createContext<CategoryContextProps | undefined>(
  undefined
);

// Provider component
interface CategoryProviderProps {
  categories: Category[];
  children: ReactNode;
}

export const CategoryProvider: React.FC<CategoryProviderProps> = ({
  categories,
  children,
}) => {
  const {
    path,
    currentCategories,
    handleNext,
    handleBreadcrumbClick,
    resetToRoot,
    selectedCategory,
    resetCategory,
  } = useCategoryNavigation(categories);

  return (
    <CategoryContext.Provider
      value={{
        path,
        currentCategories,
        handleNext,
        handleBreadcrumbClick,
        resetToRoot,
        selectedCategory,
        resetCategory,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

// Custom hook to consume context
export const useCategoryContext = () => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error(
      'useCategoryContext must be used within a CategoryProvider'
    );
  }
  return context;
};
