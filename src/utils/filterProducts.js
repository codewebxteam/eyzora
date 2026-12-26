export function filterAndSortProducts(products, filters) {
  const { category, shape, frameType, brand, color, material, gender, lensType, maxPrice, search, sort } = filters;

  const filtered = products.filter((item) => {
    if (category && category !== 'all' && item.category !== category) return false;
    if (shape && shape !== 'all' && item.shape.toLowerCase() !== shape.toLowerCase()) return false;
    if (frameType && frameType !== 'all' && item.frameType.toLowerCase() !== frameType.toLowerCase()) return false;
    if (brand && brand !== 'all' && item.brand.toLowerCase() !== brand.toLowerCase()) return false;
    if (material && material !== 'all' && item.material.toLowerCase() !== material.toLowerCase()) return false;
    if (gender && gender !== 'all') {
      const g = gender.toLowerCase();
      const itemG = item.gender.toLowerCase();
      if (g === 'kids') {
        if (itemG !== 'kids') return false;
      } else if (itemG !== g && itemG !== 'unisex') {
        return false;
      }
    }
    if (color && color !== 'all') {
      const hasColor = item.colors.some((c) => c.colorFamily.toLowerCase() === color.toLowerCase());
      if (!hasColor) return false;
    }
    if (lensType && lensType !== 'all') {
      const supportsLens = item.supportedLensTypes?.some((lt) => lt.toLowerCase() === lensType.toLowerCase());
      if (!supportsLens) return false;
    }
    if (maxPrice && item.price > Number(maxPrice)) return false;
    if (search) {
      const q = search.toLowerCase();
      const hay = `${item.name} ${item.brand} ${item.subtitle} ${item.shape} ${item.frameType} ${item.material} ${item.category} ${item.gender}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  else if (sort === 'discount') sorted.sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
  else if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
  else sorted.sort((a, b) => b.reviewCount - a.reviewCount);

  return sorted;
}
