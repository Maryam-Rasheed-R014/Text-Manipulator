import React, { useState } from "react";


export default function Form(props) {


    let placeholder= 'Enter text here';
  const upOnClick = () => {
    console.log("handling event on click");
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("text captalized", 'success')
  };

  const replaceOnClick = () => {
    console.log("handling event on click");
    let oldText = prompt("enter text you want to replace");
    let newText = prompt("what you want to add ");
    let replaced = text.replaceAll(oldText, newText);
    setText(replaced);
 props.showAlert("text replaced", 'success')
  };
  const lowOnClick = () => {
    console.log("handling event on click");
    let newText = text.toLowerCase();
    setText(newText);
props.showAlert("text converted to lower Case", 'success')
  };

  const reverseOnClick = () => {
    const newText = text.split("").reverse().join("");
    setText(newText);
  props.showAlert("text reversed", 'success')
  };


  const handleOnChange = (event) => {
    console.log("handling evet on change");
    setText(event.target.value);
  };

  let currentCharIndex = 0;
let utterance;
let isPaused = false;

const readloud = () => {
  // If speaking, stop and save position
  if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
    window.speechSynthesis.cancel();
    isPaused = true;
    return;
  }

  // If paused, resume from saved index
  const textToSpeak = text.slice(currentCharIndex);

  utterance = new SpeechSynthesisUtterance(textToSpeak);
  let read="Read Loud"
  // Track the character index
  utterance.onboundary = function (event) {
    if (event.name === "word") {
      currentCharIndex += event.charLength;
    }
  };

  utterance.onend = () => {
    currentCharIndex = 0;
    isPaused = false;
  };

  window.speechSynthesis.speak(utterance);
};


  const [text, setText] = useState("");
  return (
    <>
      <div className="container">
        <h2 className={`text-${props.mode==='dark'?'light':'dark'}`}>{props.heading}</h2>
        <div className="mb-3" >
          <textarea
            className={`form-control text bg-${props.mode}
            text-${props.mode==='dark'?'light':'dark'}`}
            id="exampleFormControlTextarea1"
            value={text}
            onChange={handleOnChange} 
            rows="8" placeholder= {placeholder} 
          ></textarea>
        </div>
       
          <div className="btn btn-primary mx-1 my-1" onClick={upOnClick}>
            UpperCase
          </div>
          <div className="btn btn-primary mx-1 my-1" onClick={replaceOnClick}>
            Replace
          </div>
          <div className="btn btn-primary mx-1 my-1" onClick={lowOnClick}>
            LowerCase
          </div>
          <div className="btn btn-primary mx-1 my-1" onClick={reverseOnClick}>
            Reverse
          </div>
          <div className="btn btn-primary mx-1 my-1" onClick={readloud}>
          Read Loud
          </div>
         
      
      </div>
      <div className="container my-1">
        <h2 className={`text-${props.mode==='dark'?'light':'dark'}`}>Your text Summary </h2>
        <p className={`text-${props.mode==='dark'?'light':'dark'}`}>
        {text.trim().split(/\s+/).filter(text => text.length > 0).length} words and {text.replace(/\s+/g, '').length} characters
        </p>
        <p className={`text-${props.mode==='dark'?'light':'dark'}`}>{0.008 * text.trim().split(/\s+/).filter(text => text.length > 0).length } mintues to read</p>
        <h2 className={`text-${props.mode==='dark'?'light':'dark'}`}>Preview</h2>
        <p className={`text-${props.mode==='dark'?'light':'dark'}`}>{text.length>0?text:"Enter some text in the text box above to preview it here"}</p>
      </div>
    </>
  );
}
