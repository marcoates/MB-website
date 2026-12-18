import "@testing-library/jest-dom";

// The tests never touch the real EmailJS account.
process.env.REACT_APP_SERVICE_ID = "service";
process.env.REACT_APP_TEMPLATE_ID = "template";
process.env.REACT_APP_PUBLIC_KEY = "key";

// What a browser has and the test environment (jsdom) does not.
window.scrollTo = () => {};
window.scrollBy = () => {};
Element.prototype.scrollIntoView = () => {};

window.matchMedia = (query) => ({
  media: query,
  matches: false,
  addListener: () => {},
  removeListener: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
});

window.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

HTMLDialogElement.prototype.showModal = function showModal() {
  this.open = true;
};

HTMLDialogElement.prototype.close = function close() {
  this.open = false;
};
