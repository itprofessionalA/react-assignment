import React from 'react'
import Navigation from './Navigation'
import '../App.css';
import Brand from './Brand';
import Features from './Features';
import Who from './Who';
import Services from './Services';
import Projects from './Projects';
import Seo from './Seo';
import Fact from './Fact';
import Says from './Says';
import Call from './Call';
import Footer from './Footer';

const Home = () => {
  return (
    <>
    <div style={{backgroundColor: "#000A1F", backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/images/Grid.png')`, width: '100%', height: '100vh'}}>
        <Navigation />
        <div className='container'>            
            <div className="row align-items-center text-white" style={{ minHeight: "90vh" }}>
                <div className="col-12 col-md-6 text-center text-md-start" style={{marginTop: '-50px'}}>
                    <img src='/images/cloud.png' alt='cloud' style={{width: '30%'}} />
                    <h1 className="fw-bold display-6">
                        We Provide{" "}
                        <span>
                        <img src="/images/bb1.png" alt="bulb" style={{ width: "40px" }} />
                        </span>{" "}
                        <br />
                        Smart Business <br /> Solutions
                    </h1>
                    <p className="lead mt-3" style={{fontSize: '14px'}}>
                        Grow your Business With Us Best Business Solutions
                    </p>
                </div>

                <div className="col-12 col-md-6 text-center">
                    <div>
                        <img src='/images/cloud.png' alt='cloud' style={{width: '30%'}} />
                    </div>
                    <img src='/images/cloud.png' alt='cloud' style={{width: '30%'}} />
                    <img
                        src="/images/Image_Forground.png" 
                        alt="hero"
                        className="img-fluid"
                        style={{ maxWidth: "70%" }}
                    />
                </div>
                
            </div>
        </div>
    </div>
    
    <div style={{backgroundImage: `url('/images/Vector_1.png')`, width: '100%', marginTop: '-320px', backgroundRepeat: 'no-repeat', minHeight: '100%'}}>
        <div className='container'>
            <Brand />                
        </div>
        
        <div style={{backgroundColor: '#000A1F'}}>
            <div className='container' >
                <div >   
                    <Features />       
                    <Who />   
                    <Services />
                    <Projects />
                    <Seo />
                    <Fact />
                    <Says />
                    <Call />
                    <Footer />
                </div>
            </div>
        </div>
    </div>    
    </>
  )
}

export default Home
