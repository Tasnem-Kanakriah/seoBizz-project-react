import './ContactUsSection.css'


const ContactUsSection = () => {
    return (
        <section>
            <div className="container" id="contact">
                <div className="contact">
                    <div className="address">
                        <h3>Address</h3>
                        <h4>868 S. La Sierra Drive</h4>
                    </div>
                    <div className="email">
                        <h3>Email</h3>
                        <h4>info@companyname.com</h4>
                    </div>
                    <div className="phone">
                        <h3>Phone</h3>
                        <h4>+1 (222) 400-5555</h4>
                    </div>
                    <button>Contact Us</button>
                </div>
            </div>
        </section>
    )
}

export default ContactUsSection