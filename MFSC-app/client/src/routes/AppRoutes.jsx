import { Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import HomePage from '../pages/Home/HomePage.jsx';
import BusinessPage from '../pages/Business/BusinessPage.jsx';
import IndividualsPage from '../pages/Individuals/IndividualsPage.jsx';
import ResourcesPage from '../pages/Resources/ResourcesPage.jsx';
import AboutPage from '../pages/About/AboutPage.jsx';
import AssessmentPage from '../pages/Assessment/AssessmentPage.jsx';
import NotFoundPage from '../pages/NotFound/NotFoundPage.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="business" element={<BusinessPage />} />
        <Route path="individuals" element={<IndividualsPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="assessment" element={<AssessmentPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
