import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { AudioProvider } from "./context/AudioContext";
import { AuthProvider } from "./context/AuthContext";
import { LikedProvider } from "./context/LikedContext";

import MainLayout from "./components/layout/MainLayout";
import ProtectedRoute from "./components/ui/ProtectedRoute";
import Loader from "./components/common/Loader";

// 🔹 Lazy pages
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const AdminUpload = lazy(() => import("./pages/AdminUpload"));
const PodcastList = lazy(() => import("./pages/PodcastList"));
const PodcastDetail = lazy(() => import("./pages/PodcastDetail"));
const Liked = lazy(() => import("./pages/Liked"));
const SearchPage = lazy(() => import("./pages/Search"));
const Playlists = lazy(() => import("./pages/Playlists"));   // ✅ NEW
const Settings = lazy(() => import("./pages/Settings"));     // ✅ NEW

function App() {
  return (
    <AuthProvider>
      <AudioProvider>
        <LikedProvider>
          <Suspense fallback={<Loader />}>
            <Routes>

              {/* Default */}
              <Route path="/" element={<Navigate to="/login" />} />

              {/* Auth (NO sidebar) */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Protected (WITH sidebar) */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Dashboard />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/search"
                element={
                  <ProtectedRoute>
                    <MainLayout>
                      <SearchPage />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/liked"
                element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Liked />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/playlists"
                element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Playlists />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Settings />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin-upload"
                element={
                  <ProtectedRoute>
                    <MainLayout>
                      <AdminUpload />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              {/* Public */}
              <Route path="/podcasts" element={<PodcastList />} />
              <Route path="/podcasts/:id" element={<PodcastDetail />} />

            </Routes>
          </Suspense>
        </LikedProvider>
      </AudioProvider>
    </AuthProvider>
  );
}

export default App;
