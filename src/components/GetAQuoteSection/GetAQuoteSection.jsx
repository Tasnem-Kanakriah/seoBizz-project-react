import './GetAQuoteSection.css'

const GetAQuoteSection = () => {

    const inputs = [
        { id: '1', inputsType: 'text', inputsPlaceholder: 'Name' },
        { id: '2', inputsType: 'email', inputsPlaceholder: 'Email' },
        { id: '3', inputsType: 'tel', inputsPlaceholder: 'Phone' },
        { id: '4', inputsType: 'url', inputsPlaceholder: 'Website UR' },
    ]

    const inputsList = inputs.map((inputItem) => {
        return (
            <input key={inputItem.id} type={inputItem.inputsType} placeholder={inputItem.inputsPlaceholder} />
        )
    })

    return (
        <section id="contact_section">
            <h2>Get a Free Quote</h2>
            <div className="container" id="get_aquote">
                <form className="get_aquote">
                    {inputsList}
                    <textarea name="" id="" rows="5" placeholder="Message"></textarea>
                    <button>GET A QUOTE</button>
                    <h3>
                        Follow us:
                        <i className="fa-brands fa-facebook-f"></i>
                        <i className="fa-brands fa-twitter"></i>
                        <i className="fa-brands fa-youtube"></i>
                    </h3>
                </form>
            </div>
        </section>
    )
}

export default GetAQuoteSection