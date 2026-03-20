import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from './pages/login'
import Registration from './pages/registration'

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
