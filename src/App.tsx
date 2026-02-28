import {Routes, Route, Link} from 'react-router-dom';
import {lazy, Suspense} from 'react';


const Dashboard = lazy(() => import ('./pages/Dashboard'));
const Settings  = lazy(() => import ('./pages/Settings'));
const Profile   = lazy(() => import ('./pages/Profile'));

function Loading() {
  return (
    <div style={{ 
        textAlign: 'center', 
        padding: '4rem', 
        minHeight: '60vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center' 
      }}>
      <div className="spinner" />
      <p style={{ marginTop: '1.5rem', fontSize: '1.2rem' }}>Loading...</p>;
    </div>    
  );
}

function App() {
  return (
    <div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li><Link to="/settings">Setting</Link></li>
          <li><Link to="/profile">Profile</Link></li>
        </ul>
      </nav>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route
          path="/dashboard"
          element={
            <Suspense fallback={<Loading />}>
              <Dashboard />
            </Suspense>
          }
        />

        <Route
          path="/settings"
          element={
            <Suspense fallback={<Loading />}>
              <Settings />
            </Suspense>
          }
        />

        <Route
          path="/profile"
          element={
            <Suspense fallback={<Loading />}>
              <Profile />
            </Suspense>
          }
        />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
