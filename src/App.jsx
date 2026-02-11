import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Singup'


function App() {
  
  return (
   <Router>
     <Routes>
         <Route path='/' element={<Home />} />
         <Route path='/login' element={<Login />} />
         <Route path='/singup' element={<Signup />} />
     </Routes>

   </Router>
  )
}

export default App
