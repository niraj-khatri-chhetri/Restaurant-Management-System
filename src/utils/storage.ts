const saveToSession = (key: string, data: any) => {
  sessionStorage.setItem(key, JSON.stringify(data));
};

const getFromSession = <T>(key: string, fallback: T): T => {
  const stored = sessionStorage.getItem(key);
  return stored ? JSON.parse(stored) : fallback;
};

// Set item to localStorage
export function saveLocalStorageItem<T>(key: string, value: T): void {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
  } catch (error) {
    console.error(`Error setting localStorage item "${key}":`, error);
  }
}

// Get item from localStorage
export function getLocalStorageItem<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(key);
    if (!item) return null;
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error parsing localStorage item "${key}":`, error);
    return null;
  }
}

// Remove item from localStorage
export function removeLocalStorageItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing localStorage item "${key}":`, error);
  }
}
