import { useCategoryNavigation } from '@pages/Vendor/hooks/categoryHooks';
import React, { createContext, useContext, ReactNode } from 'react';
import { CategoryHierarchy } from 'types/category';

interface CategoryContextProps {
  path: CategoryHierarchy[];
  currentCategories: CategoryHierarchy[];
  handleNext: (category: CategoryHierarchy) => void;
  handleBreadcrumbClick: (index: number) => void;
  resetToRoot: () => void;
  selectedCategory?: CategoryHierarchy | null;
  resetCategory?: () => void;
}

// Create context
const CategoryContext = createContext<CategoryContextProps | undefined>(
  undefined
);

// Provider component
interface CategoryProviderProps {
  categories: CategoryHierarchy[];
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
