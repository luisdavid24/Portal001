import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ClickUpTasksModule from './ClickUpTasksModule'; // Mesa 1 (Recopila)
import "./App.css";

function App() {

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      
      <main style={{ flex: 1, padding: '2rem max(1.5rem, calc((100% - 1200px) / 2))' }}>
         <ClickUpTasksModule />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;