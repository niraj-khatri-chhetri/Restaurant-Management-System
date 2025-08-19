import { useEffect, useState } from 'react';

export interface Category {
  name: string;
  children?: Category[];
  _id: string;
}

export function useCategoryNavigation(categories: Category[]) {
  const [path, setPath] = useState<Category[]>([]);

  const [currentCategories, setCurrentCategories] =
    useState<Category[]>(categories);

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );

  // 🔑 Whenever categories update, reset state
  useEffect(() => {
    if (categories?.length) {
      setCurrentCategories(categories);
      setPath([]);
      setSelectedCategory(null);
    }
  }, [categories]);

  const handleNext = (category: Category) => {
    setSelectedCategory(category);
    if (category?.children?.length) {
      setPath((prev) => [...prev, category]);
      setCurrentCategories(category.children);
    }
  };

  const handleBreadcrumbClick = (index: number) => {
    const newPath = path.slice(0, index + 1);
    setPath(newPath);

    if (newPath.length === 0) {
      setCurrentCategories(categories);
    } else {
      setCurrentCategories(newPath[newPath.length - 1].children || []);
    }
  };

  const resetToRoot = () => {
    setPath([]);
    setCurrentCategories(categories);
  };

  return {
    path,
    currentCategories,
    handleNext,
    handleBreadcrumbClick,
    resetToRoot,
    selectedCategory,
  };
}
