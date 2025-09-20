import CaseStudyImage1 from '..//..//..//public/1.jpg'
import CaseStudyImage2 from '..//..//..//public/2.jpg'
import CaseStudyImage3 from '..//..//..//public/3.jpg'
import CaseStudyImage4 from '..//..//..//public/4.jpg'
import CaseStudyImage5 from '..//..//..//public/5.jpg'
import CaseStudyImage6 from '..//..//..//public/6.jpg'

import './CaseStudySection.css'

const casesStudy = [
    { id: '1', caseStudyImage: CaseStudyImage1, caseStudyName: 'Search Engin Optimize1', caseStudyType: 'SEO, SMM' },
    { id: '2', caseStudyImage: CaseStudyImage2, caseStudyName: 'Search Engin Optimize2', caseStudyType: 'SEO, SMM' },
    { id: '3', caseStudyImage: CaseStudyImage3, caseStudyName: 'Search Engin Optimize3', caseStudyType: 'SEO, SMM' },
    { id: '4', caseStudyImage: CaseStudyImage4, caseStudyName: 'Search Engin Optimize4', caseStudyType: 'SEO, SMM' },
    { id: '5', caseStudyImage: CaseStudyImage5, caseStudyName: 'Search Engin Optimize5', caseStudyType: 'SEO, SMM' },
    { id: '6', caseStudyImage: CaseStudyImage6, caseStudyName: 'Search Engin Optimize6', caseStudyType: 'SEO, SMM' },
]

const CaseStudyList = casesStudy.map((caseStudy) => {
    return (
        <div key={caseStudy.id} className="case_card">
            <img src={caseStudy.caseStudyImage} />
            <div className="overlay">
                <h4>{caseStudy.caseStudyName}</h4>
                <span>{caseStudy.caseStudyType}</span>
            </div>
        </div>
    );
})

const CaseStudySection = () => {
    return (
        <section id="caseStudy_section">
            <h2>SEO Case Studies</h2>
            <div id="case_studies" className="container">
                {CaseStudyList}
            </div>
        </section>
    )
}

export default CaseStudySection