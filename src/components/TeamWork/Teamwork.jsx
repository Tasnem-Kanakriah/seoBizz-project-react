import './Teamwork.css'
import memberImage1 from '../../../public/team-member-1.jpg'
import memberImage2 from '../../../public/team-member-2.jpg'
import memberImage3 from '../../../public/team-member-3.jpg'
import memberImage4 from '../../../public/team-member-4.jpg'
import memberImage5 from '../../../public/team-member-5.jpg'
import memberImage6 from '../../../public/team-member-6.jpg'

const Teamwork = () => {

    const teamworkInfo = [
        {id: '1', memberName: 'Steve Johnson', memberWork: 'Chief Executive Officer', memberImage: memberImage1},
        {id: '2', memberName: 'Olivia Jackson', memberWork: 'Chief Operating Officer', memberImage: memberImage2},
        {id: '3', memberName: 'Tamerlan Aziev', memberWork: 'Chief Technology Officer', memberImage: memberImage3},
        {id: '4', memberName: 'Silva Perry', memberWork: 'Head Marketing', memberImage: memberImage4},
        {id: '5', memberName: 'John Kenny', memberWork: 'Senior Design Strategist', memberImage: memberImage5},
        {id: '6', memberName: 'David Schwimmer', memberWork: 'Web Developer', memberImage: memberImage6},
    ]

    const TeamworkInfoList = teamworkInfo.map( (member) => {
        return(
            <div key={member.id} className="personal_card">
                    <img src={member.memberImage} />
                    <h3>{member.memberName}</h3>
                    <span>{member.memberWork}</span>
                </div>
        )
    } )

    return (
        <section id="ourTeam_section">
            <h2>Teamwork Makes the Dream Work</h2>
            <p>
                Ut blandit sem vitae ipsum vestibulum finibus. Pellentesque habitant morbi tristique senectus
            </p>
            <div className="container" id="teamwork">
                
                {TeamworkInfoList}
            </div>
        </section>
    )
}

export default Teamwork