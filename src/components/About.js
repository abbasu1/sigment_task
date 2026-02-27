import { NavigateTo } from 'sigment';

function About() {
  return div({ class: "about-page" },
    h1("About Me"),
    p(`Welcome to my corner of the web! I am a passionate developer who loves exploring new technologies and building efficient applications.`),
    p(`This website is a demonstration of the Sigment framework, showcasing its capabilities in building fast, reactive single-page applications with minimal overhead.`),
    p(`Outside of coding, I enjoy writing about tech, contributing to open-source projects, and learning about modern web architecture.`),
    div({ class: "action-bar" },
      button({ onClick: () => NavigateTo("/articles") }, "Explore Articles")
    )
  );
}

export default About;