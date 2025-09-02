export const isVariantStateComplete = (
  variantState: Record<string, string | string[]>
) => {
  if (!variantState) return false;
  return Object.values(variantState).every(
    (options) => Array.isArray(options) && options.length > 0
  );
};
