import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { MemoryRouter } from "react-router";
import App from "./App.jsx";

function renderPage(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

test("displays the home page", () => {
  renderPage("/");
  expect(
    screen.getByText("Welcome to Reading Planner")
  ).toBeInTheDocument();
});

test("shows an empty reading list", () => {
  renderPage("/plan");
  expect(
    screen.getByText("No reading entries yet.")
  ).toBeInTheDocument();
});

test("shows invalid page", () => {
  renderPage("/wrong-page");
  expect(
    screen.getByText("Page Not Found")
  ).toBeInTheDocument();
});

test("shows reading list heading", () => {
  renderPage("/plan");
  expect(
    screen.getByText("My Reading List")
  ).toBeInTheDocument();
});

test("shows navigation", () => {
  renderPage("/");
  expect(
    screen.getByRole("link", { name: "Home" })
  ).toBeInTheDocument();
});