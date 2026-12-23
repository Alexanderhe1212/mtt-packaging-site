/** Each image index is shared by the gallery, metadata and static export. */
export function productImageIndices({conceptSingleView = false, structure}) {
  if (conceptSingleView) return [0];
  return structure === 'fold-flat' ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4];
}
