import './App.css';
// Import of bootstrap style
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayersList from './components/PlayersList';


function App() {
  return (
    <div className="App">
      {/* Players list */}
      <PlayersList />
    </div>
  );
}

export default App;
