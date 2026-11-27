import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { AdminRoute } from './admin/AdminRoute';

import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { AdminOverview } from './admin/AdminOverview';
import { AdminProfile } from './admin/AdminProfile';
import { AdminProjects } from './admin/AdminProjects';
import { AdminSkills } from './admin/AdminSkills';
import { AdminEducation } from './admin/AdminEducation';
import { AdminExperience } from './admin/AdminExperience';
import { AdminCertifications } from './admin/AdminCertifications';
import { AdminResume } from './admin/AdminResume';
import { AdminMessages } from './admin/AdminMessages';
import { AdminSettings } from './admin/AdminSettings';
import { AdminMediaLibrary } from './admin/AdminMediaLibrary';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PortfolioDataProvider>
          <Routes>
            {/* Public Layout Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
            </Route>

            {/* Dedicated Login Portal */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Admin CMS Dashboard */}
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }
            >
              <Route index element={<AdminOverview />} />
              <Route path="profile" element={<AdminProfile />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="skills" element={<AdminSkills />} />
              <Route path="education" element={<AdminEducation />} />
              <Route path="experience" element={<AdminExperience />} />
              <Route path="certifications" element={<AdminCertifications />} />
              <Route path="resume" element={<AdminResume />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="media" element={<AdminMediaLibrary />} />
            </Route>

            {/* 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </PortfolioDataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
