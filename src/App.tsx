import './App.css';
import Navbar from './components/Navbar/Navbar';
import ClickUpTasksModule from './ClickUpTasksModule';

function App() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <ClickUpTasksModule />
      </main>
    </>
  );
}

export default App;
