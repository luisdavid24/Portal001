import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ClickUpTasksModule from './ClickUpTasksModule'; // Mesa 1 (Recopila)
import ClickUpTicketsModule from './components/ClickUpTicketsModule'; // Mesa 2 (Tickets)
import "./App.css"

function App() {
  // Estado que define cuál mesa renderizar en la vista principal
  const [currentMesa, setCurrentMesa] = useState<string>('recopila');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar activeTab={currentMesa} onTabChange={setCurrentMesa} />
      
      <main style={{ flex: 1, padding: '2rem max(1.5rem, calc((100% - 1200px) / 2))' }}>
        {currentMesa === 'recopila' ? (
          <ClickUpTasksModule />
        ) : (
          <ClickUpTicketsModule />
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;