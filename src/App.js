// App.js
import React from 'react';

import Footer from "./Components/Footer";
import Portfolio1 from './Components/Portfolio1';
import Portfolio2 from './Components/Portfolio2';

function App() {
  return (
    <div className="App">
      <Portfolio1/>
      <Portfolio2/>
      <Footer/> 
    </div>
  );
}

export default App;