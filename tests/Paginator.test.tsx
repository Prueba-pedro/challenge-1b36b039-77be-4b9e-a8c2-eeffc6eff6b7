import React from 'react';
import { render, screen } from '@testing-library/react';
import Paginator from '../src/components/Paginator';

describe('Paginator', () => {
  test('renders paginator buttons', () => {
    render(<Paginator currentPage={1} totalPages={5} onPageChange={() => {}} />);
    expect(screen.getAllByRole('button')).toHaveLength(5);
  });
});