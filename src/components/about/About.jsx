export default function About({ resumeData }) {
  return (
    <section id="about">
      <div className="row">
        <div className="three columns">
          <img
            className="profile-pic"
            src="/images/profilepic.jpg"
            alt={resumeData.name}
          />
        </div>

        <div className="nine columns main-col">
          <h2>About Me</h2>
          <p>{resumeData.aboutme}</p>

          <div className="row">
            <div className="columns contact-details">
              <h2>Contact Details</h2>
              <p className="address">
                <span>{resumeData.name}</span>
                <br />
                <span>{resumeData.address}</span>
                <br />
                <span>
                  Email Me at:{' '}
                  <a href={`mailto:${resumeData.email}`}>{resumeData.email}</a>
                </span>
                <br />
                <span>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={resumeData.website2}
                  >
                    {resumeData.website2}
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
