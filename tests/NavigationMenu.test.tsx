import React from 'react';
import { render, screen } from '@testing-library/react';
import NavigationMenu from '../src/components/NavigationMenu';

describe('NavigationMenu', () => {
  test('renders navigation links', () => {
    render(<NavigationMenu />);
    expect(screen.getByText('Inicio')).toBeInTheDocument();
    expect(screen.getByText('Cartera de inversiones')).toBeInTheDocument();
    expect(screen.getByText('Historial de transacciones')).toBeInTheDocument();
  });
});