import { Link } from "react-router-dom";
import GuideLayout, { Code } from "../components/GuideLayout.jsx";

// Photos are CC0 from Wikimedia Commons, so no credit line is needed. Keep it that way when swapping them.
const photo = (path, name) =>
  `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}/${name}/960px-${name}`;

// Drawings use a 480-wide canvas and 14px+ text so they stay readable on a phone.
const T = ({ size = 16, bold, mono, fill = "var(--ink)", ...rest }) => (
  <text
    {...rest}
    fill={fill}
    style={{ font: `${bold ? 700 : 500} ${size}px ${mono ? "var(--mono)" : '"Public Sans", sans-serif'}` }}
  />
);

const Drawing = ({ id, height, title, caption, children }) => (
  <figure className="gz-figure gz-house">
    <svg viewBox={`0 0 480 ${height}`} role="img" aria-labelledby={id}>
      <title id={id}>{title}</title>
      {children}
    </svg>
    <figcaption>{caption}</figcaption>
  </figure>
);

const ResumeDrawing = () => (
  <Drawing
    id="art-resume"
    height={300}
    title="A resume with three new highlighted lines: AI Skills Passport, Data Analytics and Cyber Security."
    caption="Three new lines on your resume, and three things you can talk about."
  >
    <rect x="70" y="10" width="340" height="280" rx="8" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
    <circle cx="108" cy="48" r="20" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="2" />
    <T x="142" y="46" size={20} bold>Your Name</T>
    <rect x="142" y="56" width="150" height="7" rx="3.5" fill="var(--line)" />
    <T x="90" y="104" size={15} bold fill="var(--link)">NEW ON YOUR RESUME</T>
    {[
      ["AI Skills Passport", "EY and Microsoft"],
      ["Data Analytics", "Deloitte, on Forage"],
      ["Cyber Security", "Deloitte, on Forage"],
    ].map(([name, by], i) => (
      <g key={name} transform={`translate(90 ${116 + i * 56})`}>
        <rect width="300" height="48" rx="8" fill="var(--yellow-soft)" stroke="var(--yellow)" strokeWidth="2" />
        <circle cx="26" cy="24" r="12" fill="var(--ink)" />
        <path d="M20 24l4 5 8-9" fill="none" stroke="var(--yellow)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <T x="50" y="21" size={16} bold>{name}</T>
        <T x="50" y="39" size={14} fill="var(--ink-2)">{by}</T>
      </g>
    ))}
  </Drawing>
);

const CourseDrawing = () => (
  <Drawing
    id="art-course"
    height={250}
    title="The AI Skills Passport in four stages: AI basics, responsible AI, AI in industry, and AI for your career, ending in a certificate."
    caption="The main topics in the course. You don't need to know any AI before you start."
  >
    {[
      ["1", "AI basics", "What it is, what it can do"],
      ["2", "Responsible AI", "Ethics, bias, staying safe"],
      ["3", "AI in industry", "Technology, business, more"],
      ["4", "AI for your career", "Tools that help you job hunt"],
    ].map(([n, name, text], i) => (
      <g key={n} transform={`translate(${i % 2 ? 246 : 4} ${i < 2 ? 6 : 100})`}>
        <rect width="230" height="82" rx="10" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="24" cy="28" r="13" fill="var(--yellow)" />
        <T x="24" y="34" size={16} bold textAnchor="middle">{n}</T>
        <T x="46" y="34" size={17} bold>{name}</T>
        <T x="14" y="64" size={14} fill="var(--ink-2)">{text}</T>
      </g>
    ))}
    <rect x="4" y="196" width="472" height="46" rx="10" fill="var(--ink)" />
    <T x="240" y="225" size={17} bold fill="var(--yellow)" textAnchor="middle">★ EY and Microsoft certificate</T>
  </Drawing>
);

const DashboardDrawing = () => (
  <Drawing
    id="art-dashboard"
    height={270}
    title="A sample dashboard: a bar chart of machine downtime by factory, with the highest bar highlighted."
    caption="The kind of dashboard you build. One look tells you which factory needs help. Numbers are made up."
  >
    <rect x="4" y="4" width="472" height="262" rx="10" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
    <T x="22" y="34" size={18} bold>Machine downtime by factory</T>
    <T x="22" y="54" size={14} fill="var(--ink-2)">Hours stopped this month</T>
    <path d="M30 226h420" stroke="var(--ink)" strokeWidth="2" />
    {[["A", 18], ["B", 42], ["C", 25], ["D", 12]].map(([name, hours], i) => {
      const h = hours * 3;
      const x = 56 + i * 100;
      return (
        <g key={name}>
          <rect x={x} y={226 - h} width="64" height={h} rx="4" fill={name === "B" ? "var(--orange)" : "var(--yellow)"} />
          <T x={x + 32} y={218 - h} size={16} bold textAnchor="middle">{hours}</T>
          <T x={x + 32} y="248" size={14} fill="var(--ink-2)" textAnchor="middle">Factory {name}</T>
        </g>
      );
    })}
  </Drawing>
);

const LogDrawing = () => (
  <Drawing
    id="art-log"
    height={250}
    title="A sample web log. Two users open pages normally. A third fails to log in three times within three seconds, which is suspicious."
    caption="Spot the odd one: three failed logins in three seconds. This is a made-up example, not the log from the task."
  >
    <rect x="4" y="4" width="472" height="242" rx="10" fill="var(--ink)" />
    {["#e8823c", "#ffd21f", "#ecdfbf"].map((c, i) => (
      <circle key={c} cx={24 + i * 18} cy="24" r="5" fill={c} />
    ))}
    {[
      ["TIME", "USER", "REQUEST"],
      ["09:14:05", "user-12", "/home"],
      ["09:15:40", "user-31", "/orders"],
      ["09:16:01", "user-47", "login failed", true],
      ["09:16:02", "user-47", "login failed", true],
      ["09:16:03", "user-47", "login failed", true],
    ].map(([time, user, req, odd], i) => {
      const cell = { y: 62 + i * 33, size: 15, mono: true, bold: odd, fill: odd ? "var(--ink)" : i ? "#fffaeb" : "var(--yellow)" };
      return (
        <g key={time}>
          {odd && <rect x="10" y={42 + i * 33} width="460" height="29" rx="5" fill="var(--yellow)" />}
          <T x="22" {...cell}>{time}</T>
          <T x="140" {...cell}>{user}</T>
          <T x="250" {...cell}>{req}</T>
        </g>
      );
    })}
  </Drawing>
);

const TimeDrawing = () => (
  <Drawing
    id="art-time"
    height={196}
    title="Time needed: Cyber Security up to 1 hour, Data Analytics up to 2 hours, AI Skills Passport up to 10 hours."
    caption="The longest each one should take, going by the official pages."
  >
    {[
      ["1. Cyber Security", 1, "up to 1 hour"],
      ["2. Data Analytics", 2, "up to 2 hours"],
      ["3. AI Skills Passport", 10, "up to 10 hours"],
    ].map(([name, hours, label], i) => (
      <g key={name} transform={`translate(6 ${8 + i * 62})`}>
        <T x="0" y="16" size={16} bold>{name}</T>
        <T x="468" y="16" size={15} fill="var(--ink-2)" textAnchor="end">{label}</T>
        <rect y="26" width="468" height="20" rx="10" fill="var(--line)" />
        <rect y="26" width={46.8 * hours} height="20" rx="10" fill="var(--orange)" />
      </g>
    ))}
  </Drawing>
);

const CERTS = [
  {
    id: "ai-skills-passport",
    name: "AI Skills Passport",
    logo: "https://www.google.com/s2/favicons?domain=ey.com&sz=128",
    url: "https://www.ey.com/en_gl/ai-skills-passport",
    topics: "EY and Microsoft · Free · 6 to 10 hours · Beginner, age 16+",
    about:
      "A beginner course on what AI is, how it works and how to use it responsibly. There are optional parts on AI in areas like sustainability, technology and business, plus lessons on using AI tools in your job search. No coding needed.",
    Art: CourseDrawing,
    why: "Most office jobs now touch AI in some way. This course gives you the right words for it, so you can explain what AI is good at, where it goes wrong and why a person still has to check its work.",
    tip: "Keep a note open while you study. Write down one way AI could help in the job you want. That note becomes an interview answer.",
    learn: [
      "AI fundamentals: what it is, the main types and what each can do",
      "Responsible AI: ethics, bias and using it safely",
      "How AI is used in real industries and everyday work",
    ],
    get: "A certificate of completion carrying both the EY and Microsoft names.",
    start:
      "Open the page, choose Register now, accept the terms and sign up. The hub offers several languages, including Hindi.",
  },
  {
    id: "data-analytics",
    name: "Deloitte Data Analytics",
    logo: "https://www.google.com/s2/favicons?domain=deloitte.com&sz=128",
    url: "https://www.theforage.com/simulations/deloitte-au/data-analytics-s5zy",
    topics: "Deloitte Australia on Forage · Free · 1 to 2 hours · Intermediate",
    about:
      "A job simulation with two tasks based on client work. In the first, you take a client's machine data and turn it into a Tableau dashboard. The second is data work in Excel. Example answers from Deloitte's team show you how they would do it.",
    img: photo("0/0f", "Analytics_2016-02-26_at_10.19.24_AM.jpg"),
    alt: "A laptop showing a line chart and a pie chart",
    Art: DashboardDrawing,
    why: "Almost every company has more data than it can read. Someone who can turn a messy file into one clear chart is useful in sales, finance, operations and marketing, not only in tech.",
    tip: "Try the task yourself before you open the example answer. Then compare the two and note one thing you'd do differently.",
    learn: [
      "Data analysis: finding the answer inside raw data",
      "Data visualization: building a dashboard in Tableau",
      "Database design and Microsoft Excel",
    ],
    get: "A certificate of completion, a ready-made resume snippet and interview tips.",
    start:
      "Press Start Free Simulation and create a free Forage account. If you've never opened Tableau or Excel, watch a short beginner video first.",
  },
  {
    id: "cyber",
    name: "Deloitte Cyber Security",
    logo: "https://www.google.com/s2/favicons?domain=deloitte.com&sz=128",
    url: "https://www.theforage.com/simulations/deloitte-au/cyber-c1e3",
    topics: "Deloitte Australia on Forage · Free · 30 to 60 minutes · Introductory",
    about:
      "A single task that plays like a detective case. A client's private information has leaked. You read their web activity logs, spot the suspicious user and work out where the breach came from.",
    img: photo("5/50", "Macro_laptop_coding_%28Unsplash%29.jpg"),
    alt: "Close-up of code on a laptop screen",
    Art: LogDrawing,
    why: "Every business with a website or an app has something to protect. Even if you never work in security, knowing how a breach is traced makes you a more careful developer, analyst or manager.",
    tip: "Look for patterns, not single lines. Ask yourself what a normal user would do, then look for the one who doesn't fit.",
    learn: [
      "Application security: how a weak spot in an app gets used",
      "Computer networking: reading web requests in a log",
      "Digital forensics: following the evidence after a breach",
    ],
    get: "A certificate of completion, a ready-made resume snippet and interview tips.",
    start:
      "Press Start Free Simulation and sign in with the same Forage account. You don't need any security background.",
  },
];

const RESUME = `CERTIFICATIONS
AI Skills Passport, EY and Microsoft, [Month Year]

VIRTUAL JOB SIMULATIONS
Data Analytics Job Simulation, Deloitte Australia (Forage), [Month Year]
- Built a Tableau dashboard from a client's machine data
- Analysed and classified data in Excel

Cyber Job Simulation, Deloitte Australia (Forage), [Month Year]
- Read web activity logs to trace the source of a data breach
- Identified suspicious user activity`;

const toc = [
  { id: "compare", title: "The 3 certificates compared" },
  ...CERTS.map(({ id, name }) => ({ id, title: name })),
  { id: "order", title: "Which one should you do first?" },
  { id: "resume", title: "How do you put them on your resume?" },
  { id: "stronger", title: "How do you make them count for more?" },
  { id: "interview", title: "What do you say in an interview?" },
  { id: "faq", title: "FAQ" },
];

// Heading with the ★ anchor link every guide uses.
const H = ({ id, children }) => (
  <h2 id={id}>
    {children}
    <a href={`#${id}`} className="gz-anchor" aria-hidden="true" tabIndex={-1}>
      ★
    </a>
  </h2>
);

function Cert({ id, name, logo, url, topics, about, why, tip, img, alt, Art, learn, get, start }) {
  return (
    <section className="gz-cert" aria-labelledby={id}>
      <div className="gz-cert__head">
        <img className="gz-cert__logo" src={logo} alt="" width="48" height="48" loading="lazy" />
        <div>
          <H id={id}>{name}</H>
          <p className="gz-cert__topics">{topics}</p>
        </div>
      </div>
      {img && (
        <figure className="gz-figure">
          <img src={img} alt={alt} width="960" height="640" loading="lazy" />
        </figure>
      )}
      <p>{about}</p>
      <p>
        <strong>Why it matters:</strong> {why}
      </p>
      <Art />
      <p>
        <strong>What you'll learn:</strong>
      </p>
      <ul>
        {learn.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <p>
        <strong>What you get:</strong> {get}
      </p>
      <p>
        <strong>How to start:</strong> {start}
      </p>
      <p>
        <strong>Tip:</strong> {tip}
      </p>
      <a className="gz-btn gz-btn--primary" href={url} target="_blank" rel="noopener">
        Start for free →
      </a>
    </section>
  );
}

export default function JobMarketCertificatesGuide() {
  return (
    <GuideLayout
      title="3 Free Certificates to Strengthen Your Resume for the 2027 Job Market"
      dek="Free training in AI, data analytics and cyber security from EY, Microsoft and Deloitte, with direct links, honest time estimates and resume lines you can copy."
      date="December 22, 2026"
      iso="2026-12-22"
      read="8 min read"
      toc={toc}
    >
      <ResumeDrawing />

      <p>
        <strong>
          AI, data and cyber security are three skills worth having on your
          resume for 2027, and you can start all of them for free.
        </strong>{" "}
        One course comes from EY and Microsoft. The other two are short job
        simulations from Deloitte Australia, where you work through the kind
        of task its teams handle. Together they take about 8 to 13 hours.
      </p>

      <div className="gz-box">
        <p>
          <strong>Key takeaways</strong>
        </p>
        <ul>
          <li>All three are free, online and done at your own pace.</li>
          <li>Each one ends with a certificate of completion.</li>
          <li>
            Short on time? The cyber security simulation takes under an hour.
          </li>
          <li>
            They support your application. They don't replace a degree, a
            project or work experience.
          </li>
        </ul>
      </div>

      <H id="compare">The 3 certificates compared</H>
      <div className="gz-table" tabIndex={0} role="region" aria-label="Table, scrollable">
        <table>
          <thead>
            <tr>
              <th>Certificate</th>
              <th>From</th>
              <th>Time</th>
              <th>Best for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>AI Skills Passport</strong></td>
              <td>EY and Microsoft</td>
              <td>6 to 10 hours</td>
              <td>Anyone, in any field</td>
            </tr>
            <tr>
              <td><strong>Data Analytics</strong></td>
              <td>Deloitte Australia, on Forage</td>
              <td>1 to 2 hours</td>
              <td>Commerce, business, maths and tech students</td>
            </tr>
            <tr>
              <td><strong>Cyber Security</strong></td>
              <td>Deloitte Australia, on Forage</td>
              <td>30 to 60 minutes</td>
              <td>BCA, B.Tech and IT students</td>
            </tr>
          </tbody>
        </table>
      </div>

      {CERTS.map((c) => (
        <Cert key={c.id} {...c} />
      ))}

      <H id="order">Which one should you do first?</H>
      <p>Go from shortest to longest, so you finish something on day one:</p>
      <TimeDrawing />
      <ol>
        <li>
          <strong>Day 1: Cyber Security.</strong> Under an hour, no background
          needed, and you see how Forage works.
        </li>
        <li>
          <strong>Day 2: Data Analytics.</strong> Set aside two hours. Save a
          copy of your dashboard, because you'll want to show it later.
        </li>
        <li>
          <strong>The week after: AI Skills Passport.</strong> An hour or two a
          day gets you through it without rushing.
        </li>
      </ol>
      <p>
        Only want one? Choose the one closest to the job you're applying for.
        If you aren't sure yet, take the AI course, since it's useful in almost
        any role.
      </p>

      <H id="resume">How do you put them on your resume?</H>
      <p>
        Keep the course and the simulations apart. Copy this, fill in the
        dates, and keep only the lines that describe work you really did:
      </p>
      <Code lang="Resume lines">{RESUME}</Code>
      <ul>
        <li>
          <strong>Don't list Deloitte as an employer.</strong> A simulation
          isn't an internship or a job. Forage itself says to add it as an
          extracurricular activity.
        </li>
        <li>
          <strong>Write “completed”, not “certified”.</strong> These are
          certificates of completion, not professional certification exams.
        </li>
        <li>
          <strong>Add them to LinkedIn too.</strong> Put them under Licenses
          &amp; certifications, and keep the certificate PDFs in case a
          recruiter asks.
        </li>
      </ul>

      <H id="stronger">How do you make them count for more?</H>
      <p>
        Plenty of people will have the same certificates. What you do after
        finishing is what sets you apart. Pick one of these small projects:
      </p>
      <ul>
        <li>
          <strong>After the AI course:</strong> use an AI tool on one real task
          from your college or work. Write down what it got right, what it got
          wrong and what you fixed.
        </li>
        <li>
          <strong>After Data Analytics:</strong> find a free public dataset on
          something you like, such as cricket or films. Build one dashboard
          that answers one question.
        </li>
        <li>
          <strong>After Cyber Security:</strong> write a one-page report on a
          breach that made the news: what happened, how it was found and how it
          could have been stopped.
        </li>
      </ul>
      <p>
        Post the result on LinkedIn or keep it in a folder you can share. A
        recruiter can open a project, which says more than a certificate name.
      </p>

      <H id="interview">What do you say in an interview?</H>
      <p>
        The certificate gets one line on your resume. What you learned is what
        gets you talking. Prepare three short points for each one:
      </p>
      <ol>
        <li>
          <strong>The problem:</strong> “A client's private data had leaked and
          I had to find out how.”
        </li>
        <li>
          <strong>What you did:</strong> “I went through the web logs and compared
          each user's activity to find the one that didn't fit.”
        </li>
        <li>
          <strong>What you learned:</strong> “One line in a log says very
          little. The pattern across many lines tells the story.”
        </li>
      </ol>
      <p>
        Use your own words and your own findings. If it was a simulation, say
        so. Interviewers respect that far more than a stretched claim.
      </p>

      <H id="faq">FAQ</H>
      <h3>Are all three really free?</h3>
      <p>
        Yes. EY describes its course as free, and both Forage pages offer a
        free simulation. You only need to create an account.
      </p>
      <h3>Can I do them from India?</h3>
      <p>
        Yes. The Deloitte simulations come from its Australian team, but
        they're online, and students from Indian colleges have left reviews on
        both. EY and Microsoft launched the AI Skills Passport in India in
        2025.
      </p>
      <h3>Will these get me a job?</h3>
      <p>
        Not by themselves. They show that you're curious and learning, and they
        give you something real to talk about. Pair them with a project of your
        own.
      </p>
      <h3>Are there exams or grades?</h3>
      <p>
        The Forage simulations have no grades, and their assessment is
        optional. You compare your work with an example answer instead.
      </p>
      <h3>Where can I find more?</h3>
      <p>
        See{" "}
        <Link to="/free-ai-certificates">
          15 free AI and tech certificates
        </Link>{" "}
        for options from Google, IBM, AWS, Anthropic and others.
      </p>

      <div className="gz-box gz-cta">
        <p>
          <strong>Have an hour today?</strong> Start with the cyber security
          simulation and finish your first one.
        </p>
        <a className="gz-btn gz-btn--primary" href="#cyber">
          Go to Cyber Security
        </a>
      </div>
    </GuideLayout>
  );
}
