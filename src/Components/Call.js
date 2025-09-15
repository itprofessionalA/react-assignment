import React from 'react'

const Call = () => {
  return (
    <div style={{paddingTop: '100px'}}>
      <div className='row colr'>
        <div className='col-md-6 row' style={{textAlign: 'center'}}>
            <img src='/images/39cc1624f42579ec9456d1efc1cdc0e124954033.png' alt='' style={{width: '80%'}} />
        </div>  

        <div className='col-md-6'>
            <div style={{backgroundImage: `url('/images/CALL.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', width: '100%'}}>
                <div style={{textAlign: 'left', paddingLeft: '35px', paddingTop: '10px'}}>
                    <img src='/images/32a7ca94912046406c4ecb4c8021665aa316b9a0.png' alt='' />
                    <h2>Ready to Work Together In News Projects ?</h2>
                </div>
            </div>

            <div className='row mx-4' style={{textAlign: 'left', paddingRight: '100px'}}>
                <input type='text' className='form-control my-2' placeholder='Your Name*' />
                <input type='text' className='form-control my-2' placeholder='Your Email*' />
                <textarea type='text' className='form-control my-2' placeholder='Your Message*'></textarea>
                <button className='btn ' style={{width: '60%', color: '#fff', background: 'linear-gradient(to right, #186EF2, #6D18EF)'}}>Send Message</button>
            </div>
        </div> 
      </div>
    </div>
  )
}

export default Call
