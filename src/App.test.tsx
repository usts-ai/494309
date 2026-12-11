import React from "react";
import { render } from "@testing-library/react";
import App from "./App";

test("renders Webora brand", () => {
  const { getAllByText } = render(<App />);
  expect(getAllByText(/Webora/i).length).toBeGreaterThan(0);
});
