// Geometry is measured on resize, never per animation frame.
export function galleryWindow(scrollLeft, viewport, scrollWidth, cards) {
  const max = Math.max(0, scrollWidth - viewport);
  const left = Math.max(0, Math.min(max, scrollLeft));
  const visible = cards.flatMap(({ start, width }, i) => {
    const overlap = Math.min(start + width, left + viewport) - Math.max(start, left);
    return overlap >= Math.min(width, viewport) * .5 ? [i + 1] : [];
  });
  return {
    start: left < 4,
    end: max - left < 4,
    first: visible[0] ?? 0,
    last: visible.at(-1) ?? 0,
    fraction: max ? left / max : 0,
    coverage: scrollWidth ? Math.min(1, viewport / scrollWidth) : 1,
  };
}

export function adjacentIndex(index, delta, count) {
  if (!count || index < 0) return -1;
  return Math.max(0, Math.min(count - 1, index + delta));
}
