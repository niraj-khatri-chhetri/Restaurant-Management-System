const saveToSession = (key: string, data: any) => {
  sessionStorage.setItem(key, JSON.stringify(data));
};

const getFromSession = <T>(key: string, fallback: T): T => {
  const stored = sessionStorage.getItem(key);
  return stored ? JSON.parse(stored) : fallback;
};
