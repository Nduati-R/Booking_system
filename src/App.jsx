import React from 'react';
import Navbar from './components/navbar.jsx';
import { useLocation } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';


const App = () => {

  const isOwnerRoute = useLocation().pathname.includes('/owner');

  return (
    <div>
      {!isOwnerRoute && <Navbar />}
      {/* Other components and routes can be added here */}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Home />} />
        </Routes>

      </div>
    </div>
  );
};

export default App;