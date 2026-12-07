export default function Footer({ resumeData }) {
  return (
    <footer>
      <div className="row">
        <div className="twelve columns">
          <ul className="social-links">
            {resumeData.socialLinks?.map((item) => (
              <li key={item.name}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                >
                  <i className={item.className} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <ul className="copyright">
            <li>&copy; {new Date().getFullYear()} {resumeData.name}</li>
          </ul>
        </div>
        <div id="go-top">
          <a
            className="smoothscroll"
            title="Back to Top"
            href="#home"
            aria-label="Back to Top"
          >
            <i className="icon-up-open" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
