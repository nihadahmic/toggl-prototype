import { render, screen } from '@testing-library/react';
import App from './App';

test('renders timer view', () => {
  render(<App />);
  const timerLink = screen.getByText(/timer/i);
  expect(timerLink).toBeInTheDocument();
});
