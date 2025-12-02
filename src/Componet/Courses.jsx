import React from 'react';
import './Courses.css';
import './Fonts.css';



export default function Courses({ isDisabled }) {
  if (isDisabled) {
    return null;
  }


  return (
    <>
      <div className='banner' >
        <div className='newConta'>
          <div className="left">
            <img className='proImg' src={require('../img/program.png')} />
          </div>

          <div className="right">
            <h1 className="solgan">
              EXPLORE THE<br></br>
              INTERNALS<br></br>
              OF CODE
            </h1>
          </div>

        </div>
      </div>



    </>
  );
};     