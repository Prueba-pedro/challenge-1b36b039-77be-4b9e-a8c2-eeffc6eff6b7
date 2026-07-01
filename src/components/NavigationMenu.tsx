import React from 'react';
import { Link } from 'react-router-dom';

const NavigationMenu: React.FC = () => (
  <nav>
    <ul>
      <li><Link to="/">Inicio</Link></li>
      <li><Link to="/portfolio">Cartera de inversiones</Link></li>
      <li><Link to="/history">Historial de transacciones</Link></li>
    </ul>
  </nav>
);

export default NavigationMenu;