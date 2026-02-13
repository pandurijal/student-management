import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders student management system title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Student Management System/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders add student button', () => {
  render(<App />);
  const buttonElement = screen.getByText(/\+ Add New Student/i);
  expect(buttonElement).toBeInTheDocument();
});

test('renders search input', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText(/Search by name or NIM.../i);
  expect(inputElement).toBeInTheDocument();
});
