import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import Login from './pages/login'
import Registration from './pages/registration'
import Admin from './pages/admin.jsx'
import ChangePasswordWindow from './pages/ChangePasswordWindow.jsx'
import UserMain from './pages/UserMain'

function App() {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'

  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />
    }
    return children
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={isAuthenticated ? <Navigate to="/profile" replace /> : <Navigate to="/login" replace />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <UserMain />
            </ProtectedRoute>
          }
        />
        <Route path="/admin" element={<Admin />} />
        <Route path="/password-change" element={<ChangePasswordWindow />} />
      </Routes>
    </BrowserRouter>
  )
}


export default App
