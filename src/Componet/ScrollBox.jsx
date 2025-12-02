import React, { useEffect, useState } from 'react';
import './ScrollBox.css';
import { useCourse } from './CourseContext.jsx';// Import the useCourse hook
const ScrollBox = () => {
  const [isSticky, setIsSticky] = useState(false);
  const { selectedCourse, imageSrc } = useCourse(); // Use the useCourse hook to access context

  return (
    <div className={`card-bx1 ${isSticky ? 'sticky' : ''}`} >
      <div className="row">
        <div className="col-md-4" id='cm5'>
          <img src={imageSrc} alt="error" className='mmp1' />
        </div>
        <div className="col-md-7">
          <div className="card-bdy1">
            <h5 className="card-tle2">
              {selectedCourse?.title || 'Course Title'}
            </h5>

            <h5 className='cd-pmt4'>₹{selectedCourse?.price || 'Price'}/- (50%-off)</h5>
            <button className="buy-now4" >
              Enroll Now
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollBox;
