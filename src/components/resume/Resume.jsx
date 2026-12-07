export default function Resume({ resumeData }) {
  return (
    <section id="resume">
      <div className="row work">
        <div className="three columns header-col">
          <h1>
            <span>Work</span>
          </h1>
        </div>

        <div className="nine columns main-col">
          {resumeData.work?.map((item) => (
            <div
              className="row item"
              key={`${item.CompanyName}-${item.YearOfStarting}`}
            >
              <div className="twelve columns">
                <h3>{item.CompanyName}</h3>
                <p className="info">
                  {item.specialization}
                  <span>&bull;</span>{' '}
                  <em className="date">
                    {item.MonthOfStarting ? `${item.MonthOfStarting} ` : ''}
                    {item.YearOfStarting} –{' '}
                    {item.MonthOfLeaving ? `${item.MonthOfLeaving} ` : ''}
                    {item.YearOfLeaving}
                  </em>
                </p>
                {item.Achievements && <p>{item.Achievements}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="row education">
        <div className="three columns header-col">
          <h1>
            <span>Education</span>
          </h1>
        </div>

        <div className="nine columns main-col">
          {resumeData.education?.map((item) => (
            <div
              className="row item"
              key={`${item.UniversityName}-${item.YearOfPassing}`}
            >
              <div className="twelve columns">
                <h3>{item.UniversityName}</h3>
                <p className="info">
                  {item.specialization}
                  <span>&bull;</span>{' '}
                  <em className="date">
                    {item.MonthOfPassing} {item.YearOfPassing}
                  </em>
                </p>
                {item.Achievements && <p>{item.Achievements}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="row skill">
        <div className="three columns header-col">
          <h1>
            <span>Skills</span>
          </h1>
        </div>

        <div className="nine columns main-col">
          {resumeData.skillsDescription && <p>{resumeData.skillsDescription}</p>}

          <div className="skills-categories">
            {resumeData.skillCategories?.map((group) => (
              <div className="skill-group" key={group.category}>
                <h3>{group.category}</h3>
                <ul className="skill-tags">
                  {group.items.map((skill) => (
                    <li key={skill} className="skill-tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
