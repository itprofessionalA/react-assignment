import React from 'react'
import '../App.css';

const Navigation = () => {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-dark" style={{paddingTop: '20px'}}>
        <div className="container">
            <img src='/images/logo.png' alt='logo' style={{width: '10%'}} />
            <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
            >
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto" style={{marginRight: '200px'}}>
                <li className="nav-item">
                <a className="nav-link text-white" href="#home">Home</a>
                </li>
                <li className="nav-item">
                <a className="nav-link text-white" href="#clients">Clients</a>
                </li>
                <li className="nav-item">
                <a className="nav-link text-white" href="#services">Services</a>
                </li>
                <li className="nav-item">
                <a className="nav-link text-white" href="#projects">Projects</a>
                </li>
                <li className="nav-item">
                <a className="nav-link text-white" href="#about">About</a>
                </li>
                <li className="nav-item">
                <a className="nav-link text-white" href="#contact">Contact</a>
                </li>
            </ul>
            </div>
        </div>
    </nav>
    </>
  )
}

export default Navigation
