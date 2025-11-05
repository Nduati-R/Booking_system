import React from 'react';
import Navbar from './components/navbar.jsx';
import { useLocation } from 'react-router-dom';


const App = () => {

  const isOwnerRoute = useLocation().pathname.includes('/owner');

  return (
    <div>
      {!isOwnerRoute && <Navbar />}
      {/* Other components and routes can be added here */}
    </div>
  );
};

export default App;