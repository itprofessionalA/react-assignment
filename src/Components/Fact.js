import React from 'react'

const Fact = () => {
  return (
    <div style={{paddingTop: '100px'}}>
      <div className='row colr'>
        <div className='col-md-6'>
            <div style={{backgroundImage: `url('/images/FACT.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', width: '100%'}}>
                <div style={{textAlign: 'left', paddingLeft: '35px', paddingTop: '10px'}}>
                    <img src='/images/32a7ca94912046406c4ecb4c8021665aa316b9a0.png' alt='' />
                    <h2>Let’s See Our Company Achievement</h2>
                </div>
            </div>

            <div  style={{textAlign: 'left', paddingLeft: '35px', paddingTop: '10px'}}>
                <p>Sed ut perspiciatis unde omnis iste natus error sit ways voluptatem accusantium doloremque laudantium totam rem aperiam eaque epsa quae abillo inventore</p>
            </div>
        </div> 

        <div className='col-md-2'></div>
        <div className='col-md-2' style={{textAlign: 'right'}}>
            <img src='/images/icon.png' alt='' style={{width: ''}} />
        </div>      
         <div className='col-md-4'></div>    
      </div>

      <div className='row'>
            <div className='col-md-1'></div>
            <div className='col-md-3'>
                <img src='/images/feature1.png' alt='' style={{width: '100%'}} />
            </div>
      
            <div className='col-md-3'>
                <img src='/images/feature2.png' alt='' style={{width: '100%'}} />
            </div>
      
            <div className='col-md-3'>
                <img src='/images/feature3.png' alt='' style={{width: '100%'}} />
            </div>
            <div className='col-md-3'></div>
      </div>
    </div>
  )
}

export default Fact
