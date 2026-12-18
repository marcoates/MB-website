import { education } from "./education";
import { faqs } from "./faqs";
import { illustrations } from "./illustrations";
import { projects } from "./projects";
import { codingTools, graphicTools } from "./tools";
import { work } from "./work";

const text = expect.stringMatching(/\S/);
const filledList = expect.arrayContaining([expect.anything()]);

const isUnique = (list) => new Set(list).size === list.length;

// What ItemDetails and ToolList need to show an item
const details = {
  title: text,
  location: text,
  graphicTools: expect.any(Array),
  codingTools: expect.any(Array),
  description: filledList,
};

test("every project has what its page shows", () => {
  projects.forEach((project) => {
    expect(project).toMatchObject({
      ...details,
      url: expect.stringMatching(/^[a-z0-9-]+$/),
      client: text,
      cover: text,
      tags: filledList,
      images: expect.any(Array),
    });
  });
});

test("no address is used twice", () => {
  expect(isUnique(projects.map(({ url }) => url))).toBe(true);
});

test("every step of the education and every job is complete", () => {
  education.forEach((step) => expect(step).toMatchObject({ ...details, date: text, avatar: text }));
  work.forEach((job) => expect(job).toMatchObject({ ...details, date: text, logo: text }));
});

test("the level of a tool goes from 0 to 100", () => {
  [...graphicTools, ...codingTools].forEach(({ level }) => {
    expect(level).toBeGreaterThan(0);
    expect(level).toBeLessThanOrEqual(100);
  });
});

test("every question has an answer", () => {
  faqs.forEach((faq) => expect(faq).toMatchObject({ question: text, answer: text }));
});

test("every illustration has a description for screen readers", () => {
  illustrations.forEach((illustration) => {
    expect(illustration).toMatchObject({ image: text, alt: text, link: text });
  });
});
