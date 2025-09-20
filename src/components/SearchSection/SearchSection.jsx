import './SearchSection.css'
import Object1 from '../../../public/object1.png'

const SearchSection = () => {
    return (
        <section id="about_section">
            <div id="search_engin" className="container">
                <div className="search_engin_text">
                    <h2>How well do you know Search Engine Watch?</h2>
                    <p>
                        Following the success of our previous Easter trivia quiz, we decided to mix it up again this Friday
                        with
                        another quiz - this time testing how well you've been paying attention to the content we've been
                        publishing on Search Engine Watch this week All of our questions (bar one, for fun!) are drawn from
                        the
                        past week’s worth of content, including last week’s search news roundup. So brush up and give it
                        your
                        best shot!
                    </p>
                    <button>Load more</button>
                </div>
                <img src={Object1} />
            </div>
        </section>
    )
}

export default SearchSection