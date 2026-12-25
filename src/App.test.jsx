import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { App } from './App.jsx'

beforeEach(() => {
  vi.useFakeTimers()
  window.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {} })
  render(<App />)
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

const press = (name) => fireEvent.click(screen.getByRole('button', { name }))
const wait = (ms) => act(() => vi.advanceTimersByTime(ms))

test('an approved draft makes room for the next one', () => {
  press('Approve')
  expect(screen.getByText(/Only now does it go out/)).toBeTruthy()
  press('Approve') // a second press changes nothing
  wait(3000)
  expect(screen.getByText('2 of 3')).toBeTruthy()
})

test('a draft without a reason to contact cannot be approved', () => {
  press('Send back')
  wait(2000)
  press('Send back')
  wait(2000)
  press('Approve')
  expect(screen.getByText(/The system refuses this one/)).toBeTruthy()
  wait(5000)
  expect(screen.getByText('3 of 3')).toBeTruthy()
})

test('the stop switch blocks approval', () => {
  fireEvent.click(screen.getByRole('switch', { name: 'Sending is on' }))
  expect(screen.getAllByText('Stopped')).toHaveLength(2)
  press('Approve')
  expect(screen.getByText(/Sending is off, so nothing goes out/)).toBeTruthy()
  wait(5000)
  expect(screen.getByText('1 of 3')).toBeTruthy()
})

test('choosing a helper shows its limit', () => {
  press('Qualifying')
  expect(screen.getByText('Never offers a price or a discount.')).toBeTruthy()
})

test('the form names what is missing, then says plainly that nothing was sent', () => {
  press('Get early access')
  expect(screen.getByText('Enter your work email.')).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText('Your name'))
  for (const [label, value] of [['Your name', 'Dana'], ['Work email', 'dana@example.com'], ['Business name', 'Example Salon']])
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  fireEvent.click(screen.getByLabelText(/You may contact me/))
  expect(screen.queryByText('Enter your work email.')).toBeNull()
  press('Get early access')
  expect(screen.getByRole('status').textContent).toMatch(/nothing was sent/)
})
