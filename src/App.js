import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import Login from './Pages/login';
import Dashboard from './Pages/dashboard';
import Clients from './Pages/clients';
import Project from './Pages/project';
import TimeTracker from './Pages/timetracker';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/dashboard' element={<Dashboard/>}></Route>
        <Route path='/clients' element={<Clients/>}></Route>
        <Route path='/project' element={<Project/>}></Route>
        <Route path='/timetracker' element={<TimeTracker/>}></Route>
      </Routes>
    
    </BrowserRouter>
    
  );
}

export default App;
