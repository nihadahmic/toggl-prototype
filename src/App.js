import './App.css';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import DateNav from './components/DateNav';
import TaskRows from './components/TaskRows';
import Calendar from './components/Calendar';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="app__main">
        <TopBar />
        <DateNav />
        <TaskRows />
        <Calendar />
      </div>
    </div>
  );
}

export default App;
