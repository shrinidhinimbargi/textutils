import React,{useState} from 'react'

export default function Textform(props) {
  const handleOnChange=(event)=>{
    setText(event.target.value)
  }
  const handleOnClick=()=>{
    let newText=text.toUpperCase();
    setText(newText)
    props.showAlert("converted to upperCase","success")
  }
  const handleLoClick=()=>{
    let newText=text.toLowerCase();
    setText(newText)
    props.showAlert("converted to lowerCase","success")
  }
  const[text,setText]=useState("Enter the state text")
  return (
    <>
    <div className="container" style={{color:props.mode==='dark'?'white':'#042743'}}>
    <div>
        <h1>{props.heading}</h1>
<div className="mb-3" style={{color:props.mode==='dark'?'white':'#042743'}}>
  <textarea className="form-control"  value ={text} onChange={handleOnChange} style={{backgroundColor:props.mode==='dark'?'grey':'white',color:props.mode==='dark'?'white':'#042743'}} id="mybox" rows="8"></textarea>
</div>
<button className={`btn btn-${props.mode} mx-3`} onClick={handleOnClick}>Convert to Uppercase</button>
<button className={`btn btn-${props.mode} mx-3`} onClick={handleLoClick}>Convert to Lowercase</button>
    </div>
    </div>

    <div className="container" style={{color:props.mode==='dark'?'white':'#042743'}}>
      <h1>Your Text Summary</h1>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.08 * text.split(" ").length} minutes read</p>
      <h2>Text preview</h2>
      <p>{text.length===0?"Enter your text above in box to preview":text}</p>
    </div>
    </>
  )
} 
