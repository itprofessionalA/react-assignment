import React from 'react'

const Footer = () => {
  return (
    <div className='colr' style={{paddingTop: '100px', }}>
        <div className='row' style={{textAlign: 'left'}}>
            <div className='col-md-3'>
                <img src='/images/logo.png' alt='logo' style={{width: '50%'}} />
                <div style={{paddingTop: '50px'}}>
                    <h5>Follow</h5>
                    <img src='/images/facebookicon.png' alt='icon' className='mx-1' />
                    <img src='/images/twittericon.png' alt='icon' className='mx-1' />
                    <img src='/images/linkedinicon.png' alt='icon' className='mx-1' />
                    <img src='/images/instagramicon.png' alt='icon' className='mx-1' />
                </div>
            </div>
            <div className='col-md-3'>
                <h5>Services</h5>
                <span style={{fontSize: '14px'}}>
                    <p>Product Design</p>
                    <p>Business Consulting</p>
                    <p>Customer Services</p>
                    <p>Brand Identity</p>
                    <p>SEO Optimization</p>
                </span>                
            </div>
            <div className='col-md-3'>
                <h5>Contact</h5>
                <span style={{fontSize: '14px'}}>
                    <p>785 Main Street, 2nd Block <br />
                        melbourne, australia</p>
                    <p>support@gmail.com</p>
                    <p>+000 (123) 456 88</p>
                </span>                
            </div>
            <div className='col-md-3'>
                <h5>Newsletter</h5>
                <span style={{fontSize: '14px'}}>
                    <p style={{fontSize: '18px'}}>Get Every Single Update to Join Our Newsletter</p>
                    <p>Email Address <span style={{paddingLeft: '100px'}}> Sign Up </span></p>
                    <hr />
                </span>                
            </div>
        </div>
        <div className='row' style={{paddingTop: '50px', paddingBottom: '30px'}}>
            <div className='col-md-6' style={{textAlign: 'left'}}>
                <p>Copy@ 2023 Atsu. All Rights reserved</p>
            </div>
            <div className='col-md-6' style={{textAlign: 'right'}}>
            <p>Setting & Privacy &nbsp;&nbsp;&nbsp;Faqs &nbsp;&nbsp;&nbsp;Contact</p>
            </div>
        </div>
    </div>
  )
}

export default Footer 
