import { render, screen, fireEvent } from "@testing-library/react"
import LoginForm from "./LoginForm"

test("form renders correctly", () => {
  render(<LoginForm />)
  expect(screen.getByPlaceholderText("Email")).toBeInTheDocument()
  expect(screen.getByPlaceholderText("Password")).toBeInTheDocument()
  expect(screen.getByText("Login")).toBeInTheDocument()
})

test("typing works in inputs", () => {
  render(<LoginForm />)
  fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "test@mail.com" } })
  fireEvent.change(screen.getByPlaceholderText("Password"), { target: { value: "12345" } })
  expect(screen.getByPlaceholderText("Email")).toHaveValue("test@mail.com")
  expect(screen.getByPlaceholderText("Password")).toHaveValue("12345")
})

test("submitting shows welcome message", () => {
  render(<LoginForm />)
  fireEvent.change(screen.getByPlaceholderText("Email"), { target: { value: "rahul@mail.com" } })
  fireEvent.change(screen.getByPlaceholderText("Password"), { target: { value: "123" } })
  fireEvent.click(screen.getByText("Login"))
  expect(screen.getByText("Welcome, rahul@mail.com")).toBeInTheDocument()
})
