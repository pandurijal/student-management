import { render, screen } from '@testing-library/react';
import Header from './Header';

test('renders header with correct text', () => {
  render(<Header />);
  const headerElement = screen.getByText(/Student Management System \| Universitas Amikom Yogyakarta/i);
  expect(headerElement).toBeInTheDocument();
  
  const headerContainer = headerElement.closest('header');
  expect(headerContainer).toHaveStyle({
    display: 'flex',
    justifyContent: 'center'
  });
});
