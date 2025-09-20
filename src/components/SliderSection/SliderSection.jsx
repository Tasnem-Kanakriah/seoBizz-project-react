import './SliderSection.css'

import clientImage1 from "../../../public/client-1.png"
import clientImage2 from "../../../public/client-2.png"
import clientImage3 from "../../../public/client-3.png"
import clientImage4 from "../../../public/client-1.png"
import clientImage5 from "../../../public/client-2.png"
import clientImage6 from "../../../public/client-1.png"

const SliderSection = () => {

    const slider = [
        {id: '1', sliderImage: clientImage1},
        {id: '2', sliderImage: clientImage2},
        {id: '3', sliderImage: clientImage3},
        {id: '4', sliderImage: clientImage4},
        {id: '5', sliderImage: clientImage5},
        {id: '6', sliderImage: clientImage6},
    ]

    const sliderList = slider.map( (client) => {
        return(
            <img key={client.id} src={client.sliderImage} className="company_logo" />
        )
    } )

  return (
    <section>
        <div id="slider" className="container">
            <div className="slider">
                {sliderList}
            </div>
        </div>
    </section>
  )
}

export default SliderSection;

