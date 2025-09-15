import React from 'react'

const Says = () => {
  
    return (
    <div style={{paddingTop: '100px'}}>
        <div className='row colr'>
            <div className='col-md-4'></div>
            <div className='col-md-6' style={{paddingTop: '10px', textAlign: 'center'}}>
            <div style={{backgroundImage: `url('/images/says.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', width: '100%'}}>
                <div style={{paddingLeft: '35px', paddingTop: '10px'}}>
                    <img src='/images/32a7ca94912046406c4ecb4c8021665aa316b9a0.png' alt='' />
                    <h2 style={{paddingRight: '100px'}}>People’s Say About Our Support & Services</h2>
                </div>
            </div>
            </div>
            <div className='col-md-2'></div>
        </div>

        <div className="container py-5">
            <div className="row justify-content-center">
            <div className="col-md-5 mx-2" style={{background: '#1a1a2e', color: '#464548', textAlign: 'left'}}>
            <div className="testimonial-card p-4">
                <div className="quote">
                    <img src='/images/3ade16cb1fd7afbd40e75b51293721018ece89e7.png' alt='' style={{paddingBottom: '10px', width: '10%'}} />
                </div>
                <p>
                Sed ut perspiciatis unde natus error sit voluptatem accusantium
                laudant totames aperiam eaque abillo beatae vitae
                </p>
                <hr />
                <div className='row'>
                    <div className='col-md-6'>
                        <h6 className="fw-bold mt-3 colr">Richard S. Brooks</h6>
                        <small>CEO & Founder</small>
                    </div>
                    <div className="chat-icon mt-3 col-md-6" style={{textAlign: 'right'}}>
                        <img src='/images/fcbcea4a04b8ae802403fa15d9eaa27bb6be0d2a.png' alt='' style={{width: '30%'}} />
                    </div>
                </div>
            </div>
            </div>

            <div className="col-md-5 mx-2" style={{background: '#1a1a2e', color: '#464548', textAlign: 'left'}}>
            <div className="testimonial-card p-4">
                <div className="quote">
                    <img src='/images/3ade16cb1fd7afbd40e75b51293721018ece89e7.png' alt='' style={{paddingBottom: '10px', width: '10%'}} />
                </div>
                <p>
                Sed ut perspiciatis unde natus error sit voluptatem accusantium
                laudant totames aperiam eaque abillo beatae vitae
                </p>
                <hr />
                <div className='row'>
                    <div className='col-md-6'>
                        <h6 className="fw-bold mt-3 colr">Gars G. Bernhardt</h6>
                        <small>CEO & Founder</small>
                    </div>
                    <div className="chat-icon mt-3 col-md-6" style={{textAlign: 'right'}}>
                        <img src='/images/fcbcea4a04b8ae802403fa15d9eaa27bb6be0d2a.png' alt='' style={{width: '30%'}} />
                    </div>
                </div>
            </div>
            </div>
        </div>
        <img src='/images/Shape.png' alt='' style={{paddingTop: '30px'}} />   
        </div>
    </div>
  )
}

export default Says
