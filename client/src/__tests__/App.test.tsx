import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { PortfolioDataProvider } from '../context/PortfolioDataContext';
import { AuthProvider } from '../context/AuthContext';

describe('Client UI Component Tests', () => {
  it('Navbar renders brand name Kunal Khyade and resume button', () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <PortfolioDataProvider>
            <Navbar />
          </PortfolioDataProvider>
        </AuthProvider>
      </BrowserRouter>
    );

    expect(screen.getAllByText(/Kunal Khyade/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Resume/i).length).toBeGreaterThan(0);
  });
});
