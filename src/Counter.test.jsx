import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "./Counter";

test("increments counter when Increase is clicked", async () => {
  render(<Counter />);

  const increaseBtn = screen.getByText("Increase");
  await userEvent.click(increaseBtn);

  expect(screen.getByTestId("count-value"))
    .toHaveTextContent("Count: 1");
});

test("decrements counter when Decrease is clicked", async () => {
  render(<Counter />);

  const decreaseBtn = screen.getByText("Decrease");
  await userEvent.click(decreaseBtn);

  expect(screen.getByTestId("count-value"))
    .toHaveTextContent("Count: -1");
});
