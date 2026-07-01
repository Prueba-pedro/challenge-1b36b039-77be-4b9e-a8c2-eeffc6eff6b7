import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import InvestmentPortfolio from '../pages/InvestmentPortfolio';
import TransactionHistory from '../pages/TransactionHistory';

const AppRoutes: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/portfolio" element={<InvestmentPortfolio />} />
      <Route path="/history" element={<TransactionHistory />} />
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;