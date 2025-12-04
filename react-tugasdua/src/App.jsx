// import React & Suspense
import React, { Suspense } from "react";

// import Router
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";

// Import komponen
// PLAYLIST
const PlaylistList = React.lazy(() => import("./components/Playlist/List"));
const PlaylistCreate = React.lazy(() => import("./components/Playlist/Create"));
const PlaylistEdit = React.lazy(() => import("./components/Playlist/Edit"));
// LAGU
const LaguList = React.lazy(() => import("./components/Lagu/List"));
const LaguCreate = React.lazy(() => import("./components/Lagu/Create"));
const LaguEdit = React.lazy(() => import("./components/Lagu/Edit"));

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Navbar
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link" to="/playlist">
                  Playlist
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/lagu">
                  Lagu
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/playlist" element={<PlaylistList />} />
          <Route path="/playlist/create" element={<PlaylistCreate />} />
          <Route path="/playlist/edit/:id" element={<PlaylistEdit />} />
          <Route path="/lagu" element={<LaguList />} />
          <Route path="/lagu/create" element={<LaguCreate />} />
          <Route path="/lagu/edit/:id" element={<LaguEdit />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
