import emailjs from "@emailjs/browser";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "./App";
import { projects } from "./data/projects";

jest.mock("@emailjs/browser");

// Opens the website at an address, as a visitor does.
function visit(path) {
  window.history.pushState({}, "", path);
  document.body.innerHTML = '<div id="portal"></div>';
  render(<App />);
}

const button = (name) => screen.getByRole("button", { name });
const click = (element) => fireEvent.click(element);
const write = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const portfolioLinks = () =>
  screen.getAllByRole("link").filter((link) => link.getAttribute("href").startsWith("/project/"));

describe("pages", () => {
  test("the home page shows every project", () => {
    visit("/");
    expect(portfolioLinks()).toHaveLength(projects.length);
  });

  test("a picture of the portfolio opens the page of its project", () => {
    visit("/");
    click(portfolioLinks()[0]);
    expect(screen.getByRole("heading", { level: 1, name: projects[0].title })).toBeInTheDocument();
  });

  test.each(projects.map(({ title, url }) => [title, url]))("the page of %s", (title, url) => {
    visit(`/project/${url}`);
    expect(screen.getByRole("heading", { level: 1, name: title })).toBeInTheDocument();
  });

  test("an address that does not exist", () => {
    visit("/project/nothing-here");
    expect(screen.getByText("Project not found")).toBeInTheDocument();
  });
});

describe("theme", () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  test("the button changes it and the choice is remembered", () => {
    visit("/");
    click(button("Switch to dark mode"));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(button("Switch to light mode")).toBeInTheDocument();
  });
});

describe("portfolio", () => {
  test("a filter leaves only the projects with that tag", async () => {
    visit("/");
    click(button("ILLUSTRATION"));

    const titles = projects.filter(({ tags }) => tags.includes("Illustration")).map((p) => p.title);
    await waitFor(() =>
      expect(portfolioLinks().map((link) => link.textContent)).toStrictEqual(titles),
    );
  });
});

// The details open beside the list, or inside it on small screens
describe.each([
  ["large", false],
  ["small", true],
])("Education and Work on a %s screen", (size, isSmall) => {
  const { matchMedia } = window;

  beforeEach(() => {
    window.matchMedia = (query) => ({
      ...matchMedia(query),
      matches: isSmall && query === "(max-width:1000px)",
    });
    visit("/about-me");
  });

  afterEach(() => {
    window.matchMedia = matchMedia;
  });

  // The details of a step: beside the list, in a panel with their title; on small screens, under the row,
  // which stays in the list and says it is open
  const openStep = (name) =>
    isSmall
      ? screen.queryByRole("button", { name: new RegExp(`^${name}`), expanded: true })
      : screen.queryByRole("heading", { level: 3, name: new RegExp(`^${name}`) });

  test.each([
    ["Art Dreamer", "Product Designer"],
    ["Product Designer", "Art Dreamer"],
  ])("from the details of %s to the ones of %s", async (first, second) => {
    click(screen.getAllByRole("button", { name: new RegExp(first) })[0]);
    await waitFor(() => expect(openStep(first)).toBeInTheDocument());

    click(screen.getAllByRole("button", { name: new RegExp(second) })[0]);
    await waitFor(() => expect(openStep(second)).toBeInTheDocument());
    expect(openStep(first)).not.toBeInTheDocument();
  });

  test("a job", async () => {
    click(button(/Photo Retoucher/));
    expect(await screen.findByRole("heading", { name: "Photo Retoucher" })).toBeInTheDocument();
  });

  test("a finger that comes down on one row and lifts on another opens nothing", () => {
    const [art] = screen.getAllByRole("button", { name: /Art Dreamer/ });
    const [product] = screen.getAllByRole("button", { name: /Product Designer/ });
    fireEvent.pointerDown(art);
    fireEvent.click(product, { detail: 1 });
    expect(product).toHaveAttribute("aria-expanded", "false");
  });

  if (isSmall) {
    test("an open step keeps its row, and the row closes it", () => {
      const [row] = screen.getAllByRole("button", { name: /^Art Dreamer/ });
      click(row);
      expect(openStep("Art Dreamer")).toBe(row);
      click(row);
      expect(row).toHaveAttribute("aria-expanded", "false");
    });
  }
});

describe("FAQ", () => {
  test("one answer at a time is open", () => {
    visit("/");
    const first = button("What do you do today?");
    const second = button("Which tools do you use?");

    click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");

    click(second);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");

    click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });
});

describe("contact form", () => {
  beforeEach(() => {
    visit("/");
    click(button("CONTACT ME"));
    write("Name", "Ada Lovelace");
    write("Email", "ada@example.com");
    write("Message", "Hello Marco!");
  });

  test("the consent is required: without it the browser does not send the form", () => {
    const consent = screen.getByRole("checkbox");
    expect(consent).toBeInvalid();
    click(consent);
    expect(consent).toBeValid();
  });

  test("it says thanks when the message has left", async () => {
    emailjs.sendForm.mockResolvedValue();
    click(screen.getByRole("checkbox"));
    click(button("SEND"));

    expect(await screen.findByText("Thanks for your message!")).toBeInTheDocument();
    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
  });

  test("when something goes wrong it says so and keeps what was written", async () => {
    emailjs.sendForm.mockRejectedValue(new Error("offline"));
    click(screen.getByRole("checkbox"));
    click(button("SEND"));

    expect(await screen.findByRole("alert")).toHaveTextContent("Your message was not sent");
    expect(screen.getByLabelText("Message")).toHaveValue("Hello Marco!");
    expect(button("SEND")).toBeEnabled();
  });
});

describe("windows", () => {
  // What the browser does when Esc is pressed: it closes the window on top and tells the page
  const pressEsc = () => {
    const onTop = screen.getAllByRole("dialog").pop();
    onTop.close();
    fireEvent(onTop, new Event("close"));
  };

  test("Esc closes the privacy policy and leaves the contact form under it", () => {
    visit("/");
    click(button("CONTACT ME"));
    click(within(screen.getByRole("dialog")).getByRole("button", { name: "Privacy Policy" }));
    expect(screen.getAllByRole("dialog")).toHaveLength(2);

    pressEsc();
    expect(screen.getByRole("dialog", { name: "LET'S CHAT!" })).toBeInTheDocument();

    pressEsc();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("privacy", () => {
  test("YouTube is not contacted before play", () => {
    const { title, url } = projects.find((project) => project.youtube);
    visit(`/project/${url}`);
    expect(screen.queryByTitle(title)).not.toBeInTheDocument();

    click(button(`Play the video: ${title}`));
    expect(screen.getByTitle(title)).toHaveAttribute(
      "src",
      expect.stringContaining("https://www.youtube-nocookie.com/embed/"),
    );
  });
});
