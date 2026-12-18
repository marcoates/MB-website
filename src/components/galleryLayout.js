// The maths of the project galleries. Rows and columns nest, switching direction at every level.
// For a picture or a group, height = slope * width + gaps * gap, which gives exact CSS widths.

const sum = (list, value) => list.reduce((total, item) => total + value(item), 0);

// The { slope, gaps } of a picture or of a group; "ratioOf" gives the width / height of a picture.
export function shapeOf(node, isRow, ratioOf) {
  if (!Array.isArray(node)) {
    return { slope: 1 / ratioOf(node), gaps: 0 };
  }

  const parts = node.map((part) => shapeOf(part, !isRow, ratioOf));
  const spaces = parts.length - 1;

  if (isRow) {
    // side by side: the height is the same, the widths add up
    const width = sum(parts, (part) => 1 / part.slope);
    return {
      slope: 1 / width,
      gaps: (sum(parts, (part) => part.gaps / part.slope) - spaces) / width,
    };
  }

  // one above the other: the width is the same, the heights add up
  return {
    slope: sum(parts, (part) => part.slope),
    gaps: sum(parts, (part) => part.gaps) + spaces,
  };
}

// The CSS width that makes a part as tall as its row.
export function widthInRow(row, part) {
  const share = (100 * row.slope) / part.slope;
  const gaps = (row.gaps - part.gaps) / part.slope;

  return `calc(${share.toFixed(4)}% + ${gaps.toFixed(4)} * var(--galleryGap))`;
}

// Small screens: one picture per row, two when both stay readable at half width (upright pictures,
// and pictures that were in a row of three or more).
export function smallScreenRows(images, ratioOf) {
  const pictures = [];

  const collect = (group, isRow) => {
    group.forEach((part) => {
      if (Array.isArray(part)) {
        collect(part, !isRow);
      } else {
        pictures.push({
          picture: part,
          fitsHalf: ratioOf(part) < 0.8 || (isRow && group.length > 2),
        });
      }
    });
  };
  collect(images, false);

  const rows = [];
  for (let i = 0; i < pictures.length; i++) {
    if (pictures[i].fitsHalf && pictures[i + 1]?.fitsHalf) {
      rows.push([pictures[i].picture, pictures[i + 1].picture]);
      i++;
    } else {
      rows.push(pictures[i].picture);
    }
  }
  return rows;
}
