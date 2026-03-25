import { Provider } from 'react-redux';
import s from './srore/store';
import './App.css';
import Color from './components/Color';


function App() {
  return (
    <Provider store={s}>
    <div className="App">
      
      <Color/>
     
    </div>
    </Provider>
  );
}

export default App;
