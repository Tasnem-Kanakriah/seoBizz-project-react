import '../Navbar.css'

const NavigationLinks = () => {

    const navigation = [
        { id: '1', navigationName: 'ABOUT', navigationHref: '#about_section' },
        { id: '2', navigationName: 'SERVICES', navigationHref: '#services_section' },
        { id: '3', navigationName: 'CASE STUDY', navigationHref: '#caseStudy_section' },
        { id: '4', navigationName: 'PRICING', navigationHref: '#pricing_section' },
        { id: '5', navigationName: 'OUR TEAM', navigationHref: '#ourTeam_section' },
        { id: '6', navigationName: 'CONTACT', navigationHref: '#contact_section' },
        { id: '7', navigationName: 'Free Seo Analysis', navigationHref: '#analysis_section' },
    ]

    const NavigationList = navigation.map((navigationItem) => {
        return (
            <li key={navigationItem.id}>
                <a href={navigationItem.navigationHref}>
                    {navigationItem.navigationName}
                </a>
            </li>
        );
    })

    return (
        <>
        
            {NavigationList}
        </>
    );
};

export default NavigationLinks;
