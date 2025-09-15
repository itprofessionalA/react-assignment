import React from 'react'

const Brand = () => {
  return (
    <div style={{paddingTop: '300px'}}>
      <div className='row colr'>
        <div className='col-md-6'>
            <div style={{backgroundImage: `url('/images/brand.png')`, backgroundSize: 'cover', backgroundRepeat: 'round', width: '90%'}}>
                <div style={{textAlign: 'left', paddingLeft: '35px', paddingTop: '10px'}}>
                    <img src='/images/32a7ca94912046406c4ecb4c8021665aa316b9a0.png' alt='' />
                    <h2 style={{paddingRight: '50px'}}>We've More Than 254+ Global Partners</h2>
                </div>
            </div>
        </div>

        <div className='col-md-6'>
            <p style={{padding: '20px', textAlign: 'left'}}>Sed ut perspiciatis unde omnis natus error voluptatem santium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab nllo inventore veritatis quasi architecto beatae vitae</p>
        </div>
      </div>
      <hr/>
      <div >
        <img src='/images/ButtonL.png' alt='' style={{width: '25px'}} />
        <img src='/images/Partener-logo.png' alt='' style={{paddingLeft: '10px', paddingRight: '10px', width: '90%'}} />
        <img src='/images/ButtonR.png' alt='' style={{width: '25px'}} />
      </div>
    </div>
  )
}

export default Brand
