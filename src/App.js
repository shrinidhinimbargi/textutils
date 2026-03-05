import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import Alert from './components/Alert';
import React,{useState} from 'react'
import About from './components/About';
// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  const [Mode,setMode]=useState('light')
  const[alert,setAlert]=useState(null)
  const showAlert=(message,type)=>{
    setAlert({msg:message,type:type})
    setTimeout(()=>{setAlert(null)},1500)
  }
  const toggleMode = ()=>{
    if(Mode==='light'){
      setMode('dark')
      document.body.style.backgroundColor='#042743'
      showAlert("dark mode has been enabled","success")
    }
    else{
      setMode('light')
      document.body.style.backgroundColor='white'
      showAlert("light mode has been enabled","success")
    }
  }

  const palleteColor=(value)=>{
  setMode(value)
   document.body.style.backgroundColor=value
  }
  return (
  <>
   
      <Navbar title="TextUtils" mode={Mode} toggleMode={toggleMode} palleteColor={palleteColor}/>
      <Alert alert={alert} />

      <div className="container my-3">
        
              <Textform
                showAlert={showAlert}
                heading="Enter text to analyze below"
                mode={Mode}
              />
            
      </div>
   
  </>
);
}

export default App;
