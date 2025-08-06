import logo from './logo.svg';
import './App.css';
import Home from './components/pages/home/Home';
import { BrowserRouter } from 'react-router-dom';
import { BrowserRouter as Router } from 'react-router-dom'
import Dashboard from './components/pages/student/Dashboard';

function App() {
  return (
    <div className="App">
      <Router>
      <Dashboard/> 
      </Router>
    </div>
  );
}

export default App;
