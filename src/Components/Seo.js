import React, { useState } from 'react'

const Seo = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const faqs = [
    {
      question: "Why SEO Growth Business Strategy?",
      answer:
        "SEO helps improve your website’s visibility on search engines, driving organic traffic and building long-term brand authority.",
    },
    {
      question: "How We Help Your Projects?",
      answer:
        "We provide customized digital strategies, from SEO to content and marketing campaigns, ensuring measurable growth.",
    },
    {
      question: "Why Choose Our Support Services?",
      answer:
        "We offer 24/7 expert support, project evaluation, and tailored solutions to scale your business efficiently.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div style={{paddingTop: '100px'}}>
      <div className='row colr'>
        <div className='col-md-6'>
            <div style={{backgroundImage: `url('/images/SEO.png')`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', width: '100%'}}>
                <div style={{textAlign: 'left', paddingLeft: '35px', paddingTop: '10px'}}>
                    <img src='/images/32a7ca94912046406c4ecb4c8021665aa316b9a0.png' alt='' />
                    <h2>Manage Business SEO Optimization Easily</h2>
                </div>
            </div>

            <div  style={{textAlign: 'left', paddingLeft: '35px', paddingTop: '10px'}}>
                <p>Quis autem vel eum iure reprehenderit qui in ea voluptates velit esse quam molestiae consequatur velillum</p>
            </div>

            <div className='row mx-4' style={{textAlign: 'left'}}>
                {faqs.map((faq, index) => (
                <div
                key={index}
                className="mb-2 p-3 bgc"
                style={{
                    borderRadius: "5px",
                    color: "white",
                    cursor: "pointer",
                }}
                onClick={() => toggleFAQ(index)}
                >
                <h6 className="mb-0 d-flex justify-content-between align-items-center">
                    {faq.question}
                    <i
                    className={`bi ${
                        openIndex === index ? "bi-chevron-down" : "bi-chevron-right"
                    }`}
                    ></i>
                </h6>
                {openIndex === index && (
                    <p style={{ marginTop: "10px", color: "#ccc" }}>{faq.answer}</p>
                )}
                </div>
            ))}
            </div>

        </div> 
        <div className='col-md-6 row' style={{textAlign: 'center'}}>
            <img src='/images/82d8d109c612c7045dedd008f219b4af09c66af1.png' alt='' style={{width: '80%'}} />
        </div>  
         
      </div>
    </div>
  )
}

export default Seo
