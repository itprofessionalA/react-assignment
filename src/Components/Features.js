import React from 'react'

const Features = () => {
    const services = [
  {
    img: "/images/a644616aee6c84a3ed886991498dd41e4806dce4.png",
    title: "Business Growth",
    desc: "Sed perspiciatis unde omnis natus error voluptatem",
  },
  {
    img: "/images/73eb4c933348aa804290012f853b9827c18a6706.png",
    title: "User Research",
    desc: "Sed perspiciatis unde omnis natus error voluptatem",
  },
  {
    img: "/images/a18267eda75c32b62ed0f23d4e4455dd27373ebe.png",
    title: "Big Data Solution",
    desc: "Sed perspiciatis unde omnis natus error voluptatem",
  },
  {
    img: "/images/ea28f76d0face15a5b97833184c86f994777a266.png",
    title: "Product Design",
    desc: "Sed perspiciatis unde omnis natus error voluptatem",
  },
];
  return (
    <div style={{paddingTop: '100px'}}>
      <div className='row colr'>
        <div className='col-md-4 row'>
            <img src='/images/featuresimg.png' alt='' style={{width: '100%'}} />
        </div>  
        <div className='col-md-8' style={{paddingTop: '10px'}}>
            <div style={{backgroundImage: `url('/images/features.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', width: '100%'}}>
                <div style={{textAlign: 'left', paddingLeft: '35px', paddingTop: '10px'}}>
                    <img src='/images/32a7ca94912046406c4ecb4c8021665aa316b9a0.png' alt='' />
                    <h2 style={{paddingRight: '100px'}}>Explore Our Professional Business Solutions</h2>
                </div>
            </div>

            <div className='row pt-4' style={{textAlign: 'left',  paddingLeft: '25px'}}>
                <div className="row text-start">
                {services.map((service, index) => (
                <div key={index} className="col-md-6 d-flex mb-4">
                    <div className="col-3 d-flex align-items-start">
                    <img
                        src={service.img}
                        alt={service.title}
                        style={{ maxWidth: "100%", height: "auto" }}
                    />
                    </div>

                    <div className="col-9 ps-3">
                    <h5 className="text-white">{service.title}</h5>
                    <p style={{ color: "#ccc", fontSize: "14px" }}>{service.desc}</p>
                    </div>
                </div>
                ))}
            </div>
            </div>
        </div>  
      </div>
    </div>
  )
}

export default Features
