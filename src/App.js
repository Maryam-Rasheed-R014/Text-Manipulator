import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Form from './components/form';
import Alerts from './components/alerts';
import About from './components/about';
import {
  BrowserRouter as Router,
  Routes,
  Route,

} from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert]= useState(null)

  const toggleMode = () => {
   if(mode === 'dark'){
    setMode('light')
    document.body.style.backgroundColor='white'
    showAlert("light mode enabled", 'success')
   }
  else 
 { setMode('dark')
    document.body.style.backgroundColor='#263238 '
    showAlert("dark mode enabled", 'success')
 }
  };
const showAlert=(msg,type)=>{
setAlert({
  msg: msg,
  type:type
})

setTimeout(() => {
   setAlert(null)
   
}, 1000);
}
  return (
  <>
  <Router>
    <Navbar name="First React" about="About" mode={mode} toggleMode={toggleMode} />
    <Alerts alert={alert} showAlert={showAlert} />
    <div className={`container my-4 ${mode}`}>
      <Routes>
        <Route path="/about" element={<About mode={mode}  showAlert={showAlert}/>} />
        <Route path="/" element={<Form heading="Let's Analyze the Text" mode={mode} showAlert={showAlert} />} />
      </Routes>
      {/* If you want the About component to render on the main page, consider whether this is intended */}
      {/* <About /> */}
    </div>
  </Router>
</>

  );
}

export default App;
 