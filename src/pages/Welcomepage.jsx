import React from 'react'
import { Link } from 'react-router-dom';
import './Welcomepage.css'

const Welcomepage = () => {
  return (
    <>
    <div className="welcome-container">
        <h1 className='welcome-header'>Welcome to Vikas CareerBoost AI</h1>
        <Link to="/login" className="welcome-button">Get Started...</Link>
    </div>
    </>
  )
}

export default Welcomepage