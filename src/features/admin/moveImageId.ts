/**
 * The comma-separated image order after moving the image at `index` by `offset` places
 * (-1 one place earlier, 1 one place later). The value is sent as-is to the reorder action.
 */
export function moveImageId(imageIds: string[], index: number, offset: number): string {
  const ids = [...imageIds];
  const [moved] = ids.splice(index, 1);
  ids.splice(index + offset, 0, moved);
  return ids.join(",");
}
