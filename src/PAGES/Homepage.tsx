import React from 'react'
import { Link } from 'react-router-dom'
 
import   "./Homepage.css"
const Homepage = () => {
  return (
    <div>
      <div className='homepage-div'>
<h1 className='react-assign'>REACT ASSIGNMENT</h1>
<h1 className='react-to-proceed'>TO Proceed <button className='signup-button'>
        <Link to="/Project">sign up</Link>
      </button> </h1>
</div>






    </div>
  )
}

export default Homepage
