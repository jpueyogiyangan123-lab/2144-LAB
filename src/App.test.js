import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the product grid', () => {
  render(<App />);
  const productName = screen.getByText(/mechanical keyboard/i);
  expect(productName).toBeInTheDocument();
});
