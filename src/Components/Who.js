import React from 'react'
import '../App.css';

const Who = () => {
  return (
    <div style={{paddingTop: '100px'}}>
      <div className='row colr'>
        <div className='col-md-6'>
            <div style={{backgroundImage: `url('/images/Who.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', width: '100%'}}>
                <div style={{textAlign: 'left', paddingLeft: '35px', paddingTop: '10px'}}>
                    <img src='/images/32a7ca94912046406c4ecb4c8021665aa316b9a0.png' alt='' />
                    <h2>We're Awards Wining Modern Business Solutions Agency</h2>
                </div>
            </div>

            <div  style={{textAlign: 'left', paddingLeft: '35px', paddingTop: '10px'}}>
                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque epsa quae ab illo inventore veritatis architecto beatae</p>
            </div>

            <div className='row mx-4'>
                <div className='col-md-4 mx-1 my-2 bgc tech' style={{borderRadius: '5px', padding: '5px 5px 10px 5px'}}>
                    <img src='/images/check.png' alt='button' style={{width: '10%'}} /> Tech Solutions
                </div>
                <div className='col-md-3 mx-1 my-2 bgc' style={{borderRadius: '5px', padding: '5px 5px 10px 5px'}}>
                    <img src='/images/check.png' alt='button' style={{width: '10%'}} /> IT Consulting
                </div>
                <div className='col-md-4 mx-1 my-2 bgc' style={{borderRadius: '5px', padding: '5px 0px 10px 0px'}}>
                    <img src='/images/check.png' alt='button' style={{width: '10%'}} /> Web Solutions
                </div>
                <div className='col-md-4 mx-1 my-2 bgc' style={{borderRadius: '5px', padding: '5px 0px 10px 0px'}}>
                    <img src='/images/check.png' alt='button' style={{width: '10%'}} /> Business Growth
                </div>
                <div className='col-md-4 mx-1 my-2 bgc' style={{borderRadius: '5px', padding: '5px 0px 10px 0px'}}>
                    <img src='/images/check.png' alt='button' style={{width: '10%'}} /> Product Design
                </div>
            </div>

        </div> 
        <div className='col-md-6 row' style={{textAlign: 'center'}}>
            <img src='/images/84998ba6008c4dcaadbdecca9d31168fe5c25825.png' alt='' style={{width: '80%'}} />
        </div>  
         
      </div>
    </div>
  )
}

export default Who
