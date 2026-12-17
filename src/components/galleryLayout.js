// The maths behind the pictures of a project page (ProjectImages.jsx).
//
// In projects.js the pictures are written as rows. A list inside a row is a column, a list inside a
// column is a row again, and so on: the direction changes at every level.
//
// Nothing is cropped and all the edges are aligned, at any width of the page, because every group gets
// the height that its pictures need. For one picture, and for any group of pictures, that height depends
// on the width in the same simple way:
//
//     height = slope * width + gaps * gap      (gap is the space between two pictures)

const sum = (list, value) => list.reduce((total, item) => total + value(item), 0);

// The { slope, gaps } of a picture or of a group. "ratioOf" gives the width / height of a picture.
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

// The width (CSS) that makes a part as tall as the row it belongs to.
export function widthInRow(row, part) {
  const share = (100 * row.slope) / part.slope;
  const gaps = (row.gaps - part.gaps) / part.slope;

  return `calc(${share.toFixed(4)}% + ${gaps.toFixed(4)} * var(--galleryGap))`;
}

// On small screens there is one picture per row. They go two by two only when they are still readable at
// half the width: the upright ones, and the ones that were already small (in a row of three or more).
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
