/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LandingPage } from "./components/LandingPage";
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";
import { DashboardLayout } from "./components/dashboard/DashboardLayout";
import { DashboardOverview } from "./components/dashboard/DashboardOverview";
import { SuppliersPage } from "./components/dashboard/SuppliersPage";
import { VideoLessonsPage } from "./components/dashboard/VideoLessonsPage";
import { AccountGeneratorPage } from "./components/dashboard/AccountGeneratorPage";
import { MentorsPage } from "./components/dashboard/MentorsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="suppliers" element={<SuppliersPage />} />
          <Route path="lessons" element={<VideoLessonsPage />} />
          <Route path="tools" element={<AccountGeneratorPage />} />
          <Route path="mentors" element={<MentorsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
