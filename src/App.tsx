import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { appRoutes } from "./routes";

// Auth pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth pages: full-screen, no dashboard layout */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard pages wrapped in Layout */}
        <Route 
          path="/" 
          element={ 
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }> 
          {appRoutes.map((route) => (
            <Route
              key={route.path ?? "index"}
              path={route.path}
              element={route.element}
            >
              {route.children?.map((child) =>
                child.index ? (
                  <Route key="index" index element={child.element} />
                ) : (
                  <Route key={child.path} path={child.path} element={child.element} />
                )
              )}
            </Route>
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
