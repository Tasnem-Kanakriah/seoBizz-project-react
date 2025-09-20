import "./ServicesSection.css";

import ServiceIcon1 from "../../../public/service-icon-1.png";
import ServiceIcon2 from "../../../public/service-icon-2.png";
import ServiceIcon3 from "../../../public/service-icon-3.png";

const ServicesSection = () => {
    const services = [
        {
            id: "1",
            serviceImage: ServiceIcon1,
            serviceName: "Design",
            serviceParagraph:
                "Pellentesque eget velit tempus, porta ante eu, consectetur augue nunc mollis tincidunt felisporta ante eu.",
        },
        {
            id: "2",
            serviceImage: ServiceIcon2,
            serviceName: "Development",
            serviceParagraph:
                "Pellentesque eget velit tempus, porta ante eu, consectetur augue nunc mollis tincidunt felisporta ante eu.",
        },
        {
            id: "3",
            serviceImage: ServiceIcon3,
            serviceName: "Online Marketing",
            serviceParagraph:
                "Pellentesque eget velit tempus, porta ante eu, consectetur augue nunc mollis tincidunt felisporta ante eu.",
        },
    ];

    const ServicesList = services.map((service) => {
        return (
            <div className="service_card" key={service.id}>
                <img src={service.serviceImage} />
                <h3>{service.serviceName}</h3>
                <p>{service.serviceParagraph}</p>
            </div>
        );
    });

    return (
        <main id="services_section">
            <h2>Services We Provide</h2>
            <div id="services" className="container">
                <div className="services">{ServicesList}</div>
            </div>
        </main>
    );
};

export default ServicesSection;
