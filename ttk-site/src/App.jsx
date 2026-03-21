import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from './pages/login'
import Registration from './pages/registration'
import Admin from './pages/admin.jsx'
import ChangePasswordWindow from './pages/ChangePasswordWindow.jsx'

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/password-change" element={<ChangePasswordWindow />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
