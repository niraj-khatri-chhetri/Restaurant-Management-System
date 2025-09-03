export const isVariantStateComplete = (
  variantState: Record<string, string | string[]> | {}
) => {
  if (Object.keys(variantState).length === 0) return false;
  return Object.values(variantState).every(
    (options) => Array.isArray(options) && options.length > 0
  );
};
