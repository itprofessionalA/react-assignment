import React from 'react'

const Projects = () => {
  const services = [
    {
      category: "Marketing",
      title: "Tech Website Solution",
      img: "/images/1975b5e50fc808749d9a6d8546f00fa376a2f1d4.jpg",
    },
    {
      category: "Technology",
      title: "App Platform Integration",
      img: "/images/ef908691a012b486002b4348e7836cf747424295.jpg",
    },
    {
      category: "Software",
      title: "Software Tools Development",
      img: "/images/c9c338e67d6f00135d422653c1406811553d6cf6.jpg",
    },
  ];
    return (
    <div style={{paddingTop: '100px'}}>
        <div className='row colr'>
            <div className='col-md-3'></div>
            <div className='col-md-8' style={{paddingTop: '10px', textAlign: 'center'}}>
            <div style={{backgroundImage: `url('/images/Projects.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', width: '100%'}}>
                <div style={{paddingLeft: '35px', paddingTop: '10px'}}>
                    <img src='/images/32a7ca94912046406c4ecb4c8021665aa316b9a0.png' alt='' />
                    <h2 style={{paddingRight: '100px'}}>Checkout our Recently Completed Projects</h2>
                </div>
            </div>
            </div>
            <div className='col-md-2'></div>
        </div>

        <div className="container py-5">
            <div className="row g-4">
                {services.map((service, index) => (
                <div key={index} className="col-md-4">
                    <div className="card border-0 shadow-sm h-100 position-relative overflow-hidden">
                    <img
                        src={service.img}
                        className="card-img"
                        alt={service.title}
                        style={{ height: "100%", objectFit: "cover" }}
                    />
                        <div className="position-absolute bottom-0 start-0 end-1 mx-2 mb-2">
                            <div className="text-start">
                            <span
                                className="badge mb-0"
                                style={{
                                background: "linear-gradient(to right, #6D18EF, #186EF2)", 
                                color: "#fff",
                                }}
                            >
                                {service.category}
                            </span>
                            </div>

                            <div
                                className="p-3 py-4 px-4 bgc"
                                style={{
                                borderRadius: "4px",
                                }}
                            >
                                <h5 className="text-white mb-0">{service.title}</h5>
                            </div>
                        </div>
                            
                    </div>
                </div>
                ))}
            </div>
        <img src='/images/Shape.png' alt='' style={{paddingTop: '30px'}} />   
        </div>
    </div>
  )
}

export default Projects
