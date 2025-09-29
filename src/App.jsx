import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Simulation from './pages/Simulation';
import PostSimulation from './pages/PostSimulation';
import Report from './pages/Report';
import './App.css'

function App() {

  return (
    <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<Navigate to={"home"} replace />} />
                    <Route path="/home" element={<Home/>} />
                    <Route path="/simulation" element={<Simulation/>} />
                    <Route path='/post-simulation' element={<PostSimulation/>}/>
                    <Route path='/report' element={<Report/>}/>
                </Routes>
            </div>
        </Router>
  )
}

export default App
