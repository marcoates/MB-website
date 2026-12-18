import { projects } from "../data/projects";
import { shapeOf, smallScreenRows, widthInRow } from "./galleryLayout";

const ratioOf = (picture) => picture.ratio;
const sum = (numbers) => numbers.reduce((total, number) => total + number, 0);

// galleryLayout.js gives the width of a part as "calc(40% + -3 * var(--galleryGap))": here it is in pixels.
function toPixels(css, rowWidth, gap) {
  const [, share, gaps] = css.match(/^calc\((.+)% \+ (.+) \* var\(--galleryGap\)\)$/);
  return (Number(share) / 100) * rowWidth + Number(gaps) * gap;
}

// Lays out a group as the browser does. Returns its height and all the misalignments found on the way: rows
// that do not fill their width, pictures of the same row with different heights.
function layOut(node, isRow, width, gap) {
  if (!Array.isArray(node)) return { height: width / ratioOf(node), errors: [] };

  const spaces = gap * (node.length - 1);
  const row = shapeOf(node, true, ratioOf);
  const widths = node.map((part) =>
    isRow ? toPixels(widthInRow(row, shapeOf(part, false, ratioOf)), width, gap) : width,
  );
  const parts = node.map((part, index) => layOut(part, !isRow, widths[index], gap));
  const heights = parts.map(({ height }) => height);
  const errors = parts.flatMap((part) => part.errors);

  if (!isRow) return { height: sum(heights) + spaces, errors };

  return {
    height: heights[0],
    errors: [...errors, sum(widths) + spaces - width, ...heights.map((h) => h - heights[0])],
  };
}

const withPictures = projects.filter(({ images }) => images.length > 0);

describe.each([
  [1920, 25],
  [1080, 25],
  [901, 25],
])("on a page %i pixels wide", (width, gap) => {
  test.each(withPictures.map(({ title, images }) => [title, images]))(
    "the pictures of %s are aligned",
    (title, images) => {
      const errors = images.flatMap((row) => layOut(row, true, width, gap).errors);
      expect(Math.max(0, ...errors.map(Math.abs))).toBeLessThan(0.1);
    },
  );
});

describe("small screens", () => {
  const wide = { ratio: 1.8 };
  const square = { ratio: 1 };
  const upright = { ratio: 0.6 };

  test("one picture per row", () => {
    expect(smallScreenRows([wide, [square, square]], ratioOf)).toStrictEqual([
      wide,
      square,
      square,
    ]);
  });

  test("upright pictures go two by two", () => {
    expect(smallScreenRows([[upright, upright], upright], ratioOf)).toStrictEqual([
      [upright, upright],
      upright,
    ]);
  });

  test("so do the ones that were already small, in a row of three", () => {
    expect(smallScreenRows([[square, square, square]], ratioOf)).toStrictEqual([
      [square, square],
      square,
    ]);
  });
});
