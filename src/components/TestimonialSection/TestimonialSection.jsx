import { useEffect } from "react";

import './TestimonialSection.css'

const TestimonialSection = () => {

    useEffect(() => {


        const circleSlide1 = document.querySelector('#testimonial .circle_slide span:nth-of-type(1)')
        const circleSlide2 = document.querySelector('#testimonial .circle_slide span:nth-of-type(2)')

        const allCircleSlide = document.querySelectorAll('section #testimonial .circle_slide span');

        function circleSlide(circleNum) {
            circleNum.addEventListener('click', () => {
                allCircleSlide.forEach(e => {
                    e.style.backgroundColor = 'var(--white-color)';
                });
                circleNum.style.backgroundColor = 'var(--blue-color)';
            })
        }

        circleSlide(circleSlide1);
        circleSlide(circleSlide2);
        // 

        const slider = document.querySelector('section #testimonial .testimonial')

        circleSlide1.addEventListener('click', () => {
            slider.style.translate = '0'
        })

        if (window.innerWidth > 1200) {
            circleSlide1.addEventListener('click', () => {
                slider.style.translate = '0'
            })
            circleSlide2.addEventListener('click', () => {
                slider.style.translate = '-380px'
            })
        }
        if (window.innerWidth <= 1200 & window.innerWidth > 991) {
            circleSlide2.addEventListener('click', () => {
                slider.style.translate = '-570px'
            })
        }

    }, []);

    const testimonials = [
        { id: '1', testimonial: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.consectetur adipisicing elit.', testimonialName: 'WILLIAMSON', testimonialWork: 'Web Developer' },
        { id: '2', testimonial: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.consectetur adipisicing elit.', testimonialName: 'KRISTINA', testimonialWork: 'Web Designer' },
        { id: '3', testimonial: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.consectetur adipisicing elit.', testimonialName: 'SILVA', testimonialWork: 'Web Developer' },
        { id: '4', testimonial: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.consectetur adipisicing elit.', testimonialName: 'KRIS', testimonialWork: 'Web Designer' },
    ]

    const TestimonialsList = testimonials.map((testimonialItem) => {
        return (
            <div key={testimonialItem.id} className="testimonial_card">
                <div className="cloud">
                    <p>{testimonialItem.testimonial}</p>
                </div>
                <span></span>
                <h3>{testimonialItem.testimonialName}</h3>
                <h4>{testimonialItem.testimonialWork}</h4>
            </div>
        )
    })

    return (
        <section>
            <h2>Testimonial</h2>
            <div id="testimonial" className="container">
                <div className="testimonial">
                    {TestimonialsList}
                </div>
                <div className="circle_slide">
                    <span></span>
                    <span></span>
                </div>
            </div>
        </section>
    )
}

export default TestimonialSection