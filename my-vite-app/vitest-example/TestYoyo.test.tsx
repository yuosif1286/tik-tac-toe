import { test, expect } from "vitest"
import { render } from "vitest-browser-react"
import { screen } from "@testing-library/react"
import TestYoyo from "./TestYoyo"

test("renders TestYoyo component with name and age", async () => {
  render(<TestYoyo name="yoyo" age={18} />)

  // Use screen to query elements
  expect(screen.getByText("yoyo Test Component!")).toBeTruthy()
  expect(screen.getByText("18 years old")).toBeTruthy()
})
