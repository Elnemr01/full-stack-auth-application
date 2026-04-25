import './App.css'
import { Route, Routes } from 'react-router'
import InverseProtectedRoute from './protectedRoutes/InverseProtectedRoute'
import Login from './pages/Login'
import ProtectedRoute from './protectedRoutes/ProtectedRoute'
import Home from './pages/Home'
import { Toaster } from 'react-hot-toast';

function App() {

  return (
    <div className="App">
      <Toaster />
      <Routes>

        <Route path='/login' element={<InverseProtectedRoute>
          <Login />
        </InverseProtectedRoute>}/>

        <Route path='/' element={<ProtectedRoute>
          <Home/>
        </ProtectedRoute>}/>


      </Routes>
    </div>
  )
}

export default App
