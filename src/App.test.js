import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the nav bar and home page', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /astronomy tools/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /mars rovers/i })).toBeInTheDocument();
});
