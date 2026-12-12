import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Course from 'coursepage/Course';
import HomePage from 'mainpage/HomePage';

function App() {
  return (
    <Router>
      <div>
        <nav className='navBar'>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/courses">Course</Link>
            </li>
          </ul>

        </nav>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<Course />} />
        </Routes>
      </div>
    </Router>
  )
}
export default App;