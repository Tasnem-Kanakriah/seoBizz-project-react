import './PricingPlansSection.css'

const PricingPlansSection = () => {

    const featuresCard1 = [
        { id: '1', featureIcon: 'fa fa-regular fa-circle-check', featureTitle: '50GB Disk Space' },
        { id: '2', featureIcon: 'fa fa-regular fa-circle-check', featureTitle: '50 Email Accounts' },
        { id: '3', featureIcon: 'fa fa-regular fa-circle-check', featureTitle: '50GB Monthly Bandwidth' },
        { id: '4', featureIcon: 'fa fa-solid fa-xmark', featureTitle: '' },
        { id: '5', featureIcon: 'fa fa-solid fa-xmark', featureTitle: '' },
    ]
    const featuresCard2 = [
        { id: '1', featureIcon: 'fa fa-regular fa-circle-check', featureTitle: '50GB Disk Space' },
        { id: '2', featureIcon: 'fa fa-regular fa-circle-check', featureTitle: '50 Email Accounts' },
        { id: '3', featureIcon: 'fa fa-regular fa-circle-check', featureTitle: '50GB Monthly Bandwidth' },
        { id: '4', featureIcon: 'fa fa-solid fa-xmark', featureTitle: '' },
        { id: '5', featureIcon: 'fa fa-solid fa-xmark', featureTitle: '' },
    ]
    const featuresCard3 = [
        { id: '1', featureIcon: 'fa fa-regular fa-circle-check', featureTitle: '50GB Disk Space' },
        { id: '2', featureIcon: 'fa fa-regular fa-circle-check', featureTitle: '50 Email Accounts' },
        { id: '3', featureIcon: 'fa fa-regular fa-circle-check', featureTitle: '50GB Monthly Bandwidth' },
        { id: '4', featureIcon: 'fa fa-solid fa-xmark', featureTitle: '' },
        { id: '5', featureIcon: 'fa fa-solid fa-xmark', featureTitle: '' },
    ]

    const featuresList1 = featuresCard1.map((feature) => {
        return (
            <li key={feature.id}>
                <i className={feature.featureIcon}></i> {feature.featureTitle}
            </li>
        )
    })
    const featuresList2 = featuresCard2.map((feature) => {
        return (
            <li key={feature.id}>
                <i className={feature.featureIcon}></i> {feature.featureTitle}
            </li>
        )
    })
    const featuresList3 = featuresCard3.map((feature) => {
        return (
            <li key={feature.id}>
                <i className={feature.featureIcon}></i> {feature.featureTitle}
            </li>
        )
    })

    const pricingCard = [
        { id: '1', plansType: 'STANDARD', pricing: '$10.00', pricingPlans: '/month', features: featuresList1 },
        { id: '2', plansType: 'BUSINESS', pricing: '$20.00', pricingPlans: '/month', features: featuresList2 },
        { id: '3', plansType: 'GOLD', pricing: '$50.00', pricingPlans: '/month', features: featuresList3 },
    ]



    const PricingCardList = pricingCard.map((pricingPlan) => {
        return (
            <div key={pricingPlan.id} className="plan_card">
                <div className="rectangle">
                    <h3>{pricingPlan.plansType}</h3>
                    <div className="circle">
                        <b>{pricingPlan.pricing}</b>
                        <small>{pricingPlan.pricingPlans}</small>
                    </div>
                </div>
                <ul>
                    {pricingPlan.features}
                </ul>
                <button>SING UP</button>
            </div>
        )
    })

    return (
        <section id="pricing_section">
            <h2>Pricing Plans</h2>
            <div id="pricing_plans" className="container">
                {PricingCardList}
            </div>
        </section>
    )
}

export default PricingPlansSection