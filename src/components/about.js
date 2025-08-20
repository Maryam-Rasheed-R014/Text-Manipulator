 import React from 'react'
 
 export default function about(props) {
   return (
     <div>
       <div className="container" >
      <h1 className={`my-3 text-${props.mode==='dark'?'light':'dark'}`}>About Text Manipulator</h1>
      <div className="accordion" id="accordionExample">
        <div className="accordion-item" >
          <h2 className="accordion-header">
            <button
              className={`accordion-button bg-${props.mode} text-${props.mode==='dark'?'light':'primary'} ${props.mode==='dark'?'dark':'light'}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
              
            >
          <strong>What is Text Manipulator, and how can it help me?</strong>
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div className={`accordion-body bg-${props.mode} text-${props.mode==='dark'?'light':'dark'}`}>
           <strong>Text Manipulator is a powerful, easy-to-use text analysis tool</strong> designed to make your work with written content faster and smarter. Whether you're writing emails, editing essays, or managing code comments, this app lets you instantly convert text to uppercase or lowercase, count words and characters, estimate reading time, replace specific words, and even read the text out loud — all from a clean and responsive interface.


            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className={`accordion-button collapsed bg-${props.mode} text-${props.mode==='dark'?'light':'primary'} ${props.mode==='dark'?'dark':'light'}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
         <strong> Who is Text Manipulator for?</strong>
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className={`accordion-body bg-${props.mode} text-${props.mode==='dark'?'light':'dark'}`}>
              <strong> This app is perfect for students, writers, developers, and content creators</strong> anyone who works with text! Whether you’re proofreading, analyzing, or formatting, Text Manipulator simplifies repetitive tasks and gives you quick insights, helping you stay focused and productive.
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className={`accordion-button collapsed bg-${props.mode} text-${props.mode==='dark'?'light':'primary'} ${props.mode==='dark'?'dark':'light'}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
          <strong> What makes Text Manipulator different from other tools?</strong>
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div className={`accordion-body bg-${props.mode} text-${props.mode==='dark'?'light':'dark'}`}>
            <strong>Unlike basic text editors, Text Manipulator combines multiple utilities in one place
            </strong> including real-time word/letter count, reading time estimation, speech support, and text transformation features. It also adapts to light and dark modes, making it visually comfortable for long hours of use. It’s built for speed, simplicity, and productivity
            </div>
          </div>
        </div>
      </div>
    
    </div>
     </div>
   )
 }
 
    

