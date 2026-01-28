import React from 'react'
import './Education.css'

export default function Education() {
  return (
    
    <div className='education-container'>
      <div className='education-firstdiv'>
        <h2>Master of Computer Applications <span className='yellow'>MCA</span></h2>
        <p>GVP Colleg of Engineering(A)</p>
        <span className='yellow'>2024-2026</span>
        <span>CGPA: <span className='yellow'>8.2</span></span>
      </div>
      
      <div className='education-firstdiv'>
        <h2>Bachelor of Science <span className='yellow'>MSCS</span></h2>
        <p>GVP COLLEGE FOR DEGREE AND PG COURSES(A)</p>
        <span className='yellow'>2021-2024</span>
        <span>CGPA: <span className='yellow'>8.5</span></span>
      </div>
      <div className='education-firstdiv'>
        <h2>Intermediate <span className='yellow'>MPC</span></h2>
        <p>Sri Chaitanya Junior College</p>
        <span className='yellow'>2019-2021</span>
        <span>Percentage: <span className='yellow'>94.6%</span></span>
      </div>
      <div className='education-firstdiv'>
        <h2>Secondary School </h2>
        <p>Marvel School</p>
        <span className='yellow'>2019</span>
        <span>CGPA: <span className='yellow'>10</span></span>
      </div>
    </div>
  )
}
