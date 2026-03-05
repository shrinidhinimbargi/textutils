import React from 'react'
import PropTypes from 'prop-types';
// import { Link } from "react-router-dom";

export default function Navbar({
  title = "Title",
  AboutText = "About Us",mode='light',toggleMode,palleteColor
}) {
    
  return (
    <>
   <nav className={`navbar navbar-expand-lg navbar-${mode} bg-${mode}`}>
  <div className="container-fluid">
    <a className="navbar-brand" href="/">{title}</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="navbar-collapse" id="navbarScroll">
      <ul className="navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll" style={{"--bs-scroll-height": "100px"}}>
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="/about">{AboutText}</a>
        </li>
        
      </ul>
    <div className="d-flex mx-3">
  <div className="bg-primary rounded-circle mx-1" onClick={() => palleteColor("#0d6efd")} style={{height:"20px", width:"20px", cursor:"pointer"}}></div>
  <div className="bg-danger rounded-circle mx-1" onClick={() => palleteColor("#dc3545")} style={{height:"20px", width:"20px", cursor:"pointer"}}></div>
  <div className="bg-success rounded-circle mx-1" onClick={() => palleteColor("#198754")} style={{height:"20px", width:"20px", cursor:"pointer"}}></div>
  <div className="bg-warning rounded-circle mx-1" onClick={() => palleteColor("#ffc107")} style={{height:"20px", width:"20px", cursor:"pointer"}}></div>
</div>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>

      <div className={`form-check form-switch text-${mode === 'light' ? 'dark' : 'light'}`}>
  <input className="form-check-input mx-2" onClick={toggleMode} type="checkbox" role="switch" id="switchCheckDefault"/>
  <label className="form-check-label" htmlfor="switchCheckDefault">Enable Dark Mode</label>
</div>
    </div>
  </div>
</nav>
     </>
  )


     
}
Navbar.propTypes = {
  title: PropTypes.string,
  AboutText: PropTypes.string
};

