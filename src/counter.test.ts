import { describe, it, expect, beforeEach } from "vitest";
import { setupCounter } from "./counter";

describe("setupCounter", () => {
  let button: HTMLButtonElement;

  beforeEach(() => {
    button = document.createElement("button");
  });

  it("should initialize counter to 0", () => {
    setupCounter(button);
    expect(button.innerHTML).toBe("Count is 0");
  });

  it("should increment counter on click", () => {
    setupCounter(button);
    button.click();
    expect(button.innerHTML).toBe("Count is 1");
  });

  it("should increment counter multiple times", () => {
    setupCounter(button);
    button.click();
    button.click();
    button.click();
    expect(button.innerHTML).toBe("Count is 3");
  });
});
