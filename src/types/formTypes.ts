export type ArrayFormTouched<T> = {
  [K in keyof T]?: Array<Partial<T[K]>>;
};

export type ArrayFormErrors<T> = {
  [K in keyof T]?: Array<Partial<Record<keyof T[K], string>>>;
};
