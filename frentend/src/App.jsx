import './App.css'
// import DashboardLayout from './layouts/DashboardLayout'
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/routes';

function App() {

  return (
    <>
      <Router>
        <AppRoutes />
      </Router>
    </>
  )
}

export default App;
