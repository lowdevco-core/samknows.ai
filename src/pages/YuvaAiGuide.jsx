import GuideLayout from "../components/GuideLayout.jsx";

// Links on this page go to official government or programme sites only.
const FUTURESKILLS = "https://www.futureskillsprime.in/course/yuva-ai-for-all/";
const SKILL_INDIA =
  "https://www.skillindiadigital.gov.in/courses/detail/4dc1218c-e495-452c-b555-aa67ae23cdc3";
const DIKSHA = "https://learning.diksha.gov.in/course/index.php?categoryid=152";
const INDIAAI = "https://indiaai.gov.in/article/yuvaai-for-all-course";

const MODULES = [
  ["What is AI?", "What it is, and where you already meet it."],
  ["The technology behind AI", "How it works, in plain terms."],
  ["Learn and create with AI", "Use AI tools to study, write and make things."],
  ["Think and plan with AI", "Use it to work through problems and plan tasks."],
  ["AI ethics", "Using AI safely, fairly and responsibly."],
  ["The future of AI", "What's coming next, and what it could mean for you."],
];

const LANGUAGES = [
  "English",
  "Assamese",
  "Bengali",
  "Gujarati",
  "Hindi",
  "Kannada",
  "Malayalam",
  "Marathi",
  "Odia",
  "Punjabi",
  "Tamil",
  "Telugu",
];

const PLATFORMS = [
  {
    id: "futureskills-prime",
    name: "FutureSkills Prime",
    url: FUTURESKILLS,
    topics: "12 languages · Joint Participation Certificate",
    about:
      "The course page that the government's press releases link to. Choose this one if you want to learn in an Indian language.",
    start:
      "Open the page, pick your language from the dropdown, press Enrol and sign up for free.",
  },
  {
    id: "skill-india",
    name: "Skill India Digital Hub",
    url: SKILL_INDIA,
    topics: "English · Certificate of Completion · NSQF Level 2",
    about:
      "The same six topics, offered by NIELIT, the government's electronics and IT training institute. It's for learners above 14, and no formal education is required.",
    start: "Open the page, enter your mobile number and press Enroll.",
  },
  {
    id: "diksha",
    name: "DIKSHA",
    url: DIKSHA,
    topics: "Listed under NCERT · Login needed",
    about:
      "The government's school education platform lists the course too. It's a handy choice if you're a teacher or student who already uses DIKSHA.",
    start:
      "Open the list, choose Yuva AI for All and log in with your DIKSHA account. Check the certificate details there before you start.",
  },
];

const SOURCES = [
  [INDIAAI, "IndiaAI: YuvaAI for All course"],
  [
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2191334",
    "Press Information Bureau: course launch, 18 November 2025",
  ],
  [
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2214120",
    "Press Information Bureau: National AI Literacy Program, 13 January 2026",
  ],
  [FUTURESKILLS, "FutureSkills Prime: course page"],
  [SKILL_INDIA, "Skill India Digital Hub: course page"],
];

const toc = [
  { id: "details", title: "Course details" },
  { id: "learn", title: "What will you learn?" },
  { id: "languages", title: "Which languages is it in?" },
  { id: "certificate", title: "Which certificate do you get?" },
  { id: "enrol", title: "Where do you enrol?" },
  ...PLATFORMS.map(({ id, name }) => ({ id, title: name, sub: true })),
  { id: "who", title: "Who made the course?" },
  { id: "faq", title: "FAQ" },
  { id: "sources", title: "Official sources" },
];

const Anchor = ({ id }) => (
  <a href={`#${id}`} className="gz-anchor" aria-hidden="true" tabIndex={-1}>
    ★
  </a>
);

// Heading with the ★ anchor link every guide uses.
const H = ({ id, children }) => (
  <h2 id={id}>
    {children}
    <Anchor id={id} />
  </h2>
);

const Ext = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener" {...rest}>
    {children}
  </a>
);

// The photo is under the Government Open Data License - India, which requires this credit.
const Photo = ({ src, height, alt, caption, by, id }) => (
  <figure className="gz-figure">
    <div className="gz-photo">
      <button
        type="button"
        aria-label={`Show photo credit for ${alt}`}
        aria-describedby={`credit-${id}`}
        onClick={(event) => event.currentTarget.focus({ preventScroll: true })}
      >
        <img src={src} alt={alt} width="960" height={height} loading="lazy" />
      </button>
      <small className="gz-photo__credit" id={`credit-${id}`}>
        Photo: {by}, via Press Information Bureau (photo ID {id}).{" "}
        <Ext href="https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf">
          GODL-India
        </Ext>
      </small>
    </div>
    <figcaption>{caption}</figcaption>
  </figure>
);

export default function YuvaAiGuide() {
  return (
    <GuideLayout
      title="YUVA AI for All: Course Details, Languages and Certificate"
      dek="What the Government of India's free AI course covers, how long it takes, which languages it comes in and which certificate each official site gives."
      date="December 24, 2026"
      iso="2026-12-24"
      read="4 min read"
      toc={toc}
    >
      <div className="gz-figure">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/c/c5/Ministry_of_Electronics_and_Information_Technology.svg"
          alt="Ministry of Electronics and Information Technology, Government of India"
          width="2180"
          height="718"
          style={{ background: "var(--paper)", padding: "clamp(16px, 4vw, 40px)" }}
        />
      </div>

      <p>
        <strong>
          YUVA AI for All is a free beginner course on artificial intelligence
          from the Government of India.
        </strong>{" "}
        It takes about four and a half hours, needs no tech background and ends
        with a certificate. It comes from the Ministry of Electronics and
        Information Technology (MeitY) under its IndiaAI Mission.
      </p>

      <div className="gz-box">
        <p>
          <strong>Key takeaways</strong>
        </p>
        <ul>
          <li>It's free, online and done at your own pace.</li>
          <li>You can take it in English or 11 Indian languages.</li>
          <li>
            The certificate depends on where you enrol, so choose the site
            before you start.
          </li>
          <li>
            “Yuva” means youth, but the course is open to everyone.
          </li>
        </ul>
      </div>

      <H id="details">Course details</H>
      <div className="gz-table" tabIndex={0} role="region" aria-label="Course details, scrollable">
        <table>
          <tbody>
            {[
              ["Cost", "Free"],
              ["Length", "About 4 hours 30 minutes, self-paced"],
              ["Lessons", "Six short modules"],
              ["Level", "Beginner, no tech background needed"],
              ["Languages", "English and 11 Indian languages"],
              ["Certificate", "Yes, when you complete the course"],
              ["Launched", "November 2025"],
              ["From", "IndiaAI Mission, MeitY"],
            ].map(([label, value]) => (
              <tr key={label}>
                <td>
                  <strong>{label}</strong>
                </td>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H id="learn">What will you learn?</H>
      <p>The course has six modules, in this order:</p>
      <ol className="gz-steps yuva-modules">
        {MODULES.map(([name, text]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <p>
        You also practise writing better prompts, with examples from everyday
        life in India.
      </p>

      <H id="languages">Which languages is it in?</H>
      <p>
        On FutureSkills Prime you can pick any of these {LANGUAGES.length}{" "}
        languages before you enrol:
      </p>
      <p>
        <strong>{LANGUAGES.join(", ")}.</strong>
      </p>
      <p>The Skill India version is listed in English only.</p>

      <H id="certificate">Which certificate do you get?</H>
      <p>
        The government's press releases promise an official certificate to
        everyone who completes the course. The two main sites describe theirs
        differently:
      </p>
      <div className="gz-table" tabIndex={0} role="region" aria-label="Certificates compared, scrollable">
        <table>
          <thead>
            <tr>
              <th>Site</th>
              <th>Certificate</th>
              <th>Best for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>FutureSkills Prime</strong></td>
              <td>Joint Participation Certificate</td>
              <td>Learning in your own language</td>
            </tr>
            <tr>
              <td><strong>Skill India Digital Hub</strong></td>
              <td>Certificate of Completion, NSQF Level 2, 0.15 credits</td>
              <td>Adding to a resume</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        NSQF is the National Skills Qualifications Framework, India's official
        scale for skill courses. Level 2 is close to the start of it, which
        fits a beginner course.
      </p>
      <p>
        On your resume, write “completed”, not “certified”. It shows you know
        the basics of AI. It isn't a professional qualification.
      </p>

      <H id="enrol">Where do you enrol?</H>
      <p>Pick one of these official sites:</p>
      {PLATFORMS.map(({ id, name, url, topics, about, start }) => (
        <section className="gz-cert" aria-labelledby={id} key={id}>
          <h3 id={id}>
            {name}
            <Anchor id={id} />
          </h3>
          <p className="gz-cert__topics">{topics}</p>
          <p>{about}</p>
          <p>
            <strong>How to start:</strong> {start}
          </p>
          <Ext className="gz-btn gz-btn--primary" href={url}>
            Open {name} →
          </Ext>
        </section>
      ))}

      <H id="who">Who made the course?</H>
      <Photo
        src="https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/The_Secretary%2C_Ministry_of_Electronics_%26_Information_Technology_%28MeitY%29%2C_Shri_Ajay_Prakash_Sawhney_speaking_at_the_Plenary_Session_on_%E2%80%98Artificial_Intelligence_for_Effective_Governance%E2%80%99.JPG/960px-thumbnail.jpg"
        height="465"
        alt="Five speakers seated at a long table with name plates, in front of a large screen"
        caption="Ajay Prakash Sawhney, then Secretary of MeitY, speaks about AI in government in New Delhi in April 2018."
        by="Government of India"
        id="124961"
      />
      <p>
        Jaspreet Bindra and Anuj Magazine of AI &amp; Beyond created it for the
        IndiaAI Mission. The government launched it in November 2025. In
        January 2026 it became the main course of the new National AI Literacy
        Program.
      </p>

      <H id="faq">FAQ</H>
      <h3>Is YUVA AI for All really free?</h3>
      <p>
        Yes. The government says the course is free for everyone. If someone
        asks you to pay for it or for the certificate, don't.
      </p>
      <h3>Who can join?</h3>
      <p>
        Anyone. You don't need coding or a tech background. Skill India lists
        its version for learners above 14.
      </p>
      <h3>Can I just watch the lessons?</h3>
      <p>
        Yes. The <Ext href={INDIAAI}>IndiaAI course page</Ext> links to the
        lessons on its official YouTube channel. For the certificate, you need
        to complete the course on a learning site.
      </p>
      <h3>Will it get me a job?</h3>
      <p>
        Not by itself. It gives you the basics and one honest line for your
        resume. Use what you learn on a real task, so you have something to
        talk about.
      </p>

      <H id="sources">Official sources</H>
      <ul>
        {SOURCES.map(([url, label]) => (
          <li key={url}>
            <Ext href={url}>{label}</Ext>
          </li>
        ))}
      </ul>
      <p>
        Checked on December 24, 2026. Details can change, so look at the course
        page before you enrol. samknows.ai isn't connected with the Government
        of India or any of these sites.
      </p>

      <div className="gz-box gz-cta">
        <p>
          <strong>Ready to start?</strong> Pick your language and enrol for
          free.
        </p>
        <Ext className="gz-btn gz-btn--primary" href={FUTURESKILLS}>
          Start the course
        </Ext>
      </div>
    </GuideLayout>
  );
}
