import GuideLayout, { Code } from "../components/GuideLayout.jsx";


const PROMPT = `You are an experienced exam paper analyst.

Exam: [Exam name]
Subject: [Subject]
Attached: question papers from the last 7 years.

Step 1 - Check the papers
List every paper you can read, with its year. If a paper is blurry, incomplete or missing, tell me. Do not guess what it says.

Step 2 - Find the patterns
Study all the papers for:
- topics that come back again and again
- questions repeated as they are, or in different words
- question types (MCQ, numerical, short answer, long answer, case-based)
- marks given to each chapter, year by year
- how the difficulty has changed over the years
- the examiner's habits (favourite chapters, fixed question slots)

Step 3 - Build the prediction table
Columns: Likely Question | Chapter | Question Type | Seen In (years) | Frequency (e.g. 4/7 papers) | Expected Marks | Priority (High / Medium / Low) | Why

Step 4 - Make my revision plan
Group the topics into Must Do, Should Do and Quick Revision, and list them in the exact order I should study them.

Rules
- Use only the attached papers. Nothing from outside.
- Write the years next to every prediction.
- No invented data, no percentages, no guarantees.
- Point out any topic that may not be in the current syllabus.`;

const FOLLOW_UPS = [
  {
    id: "followups-paper",
    title: "Follow-up 1: Practice paper",
    text: "Builds a full mock exam from only your High priority topics. The answers sit at the very end, so you can write the paper first and check yourself after.",
    prompt: `Take only the High priority topics from your table and set a full practice paper with the same pattern, marks and difficulty as the last 3 years. Put the answer key separately at the end.`,
  },
  {
    id: "followups-chapter",
    title: "Follow-up 2: Chapter deep dive",
    text: "For the chapter that scares you most. Put its name in place of [Chapter name] and you get every question it has ever had in your papers, with the reworded repeats grouped together.",
    prompt: `Show me every question from [Chapter name] in these papers, year by year. Group together the ones that are the same question asked in different words.`,
  },
  {
    id: "followups-timetable",
    title: "Follow-up 3: Study timetable",
    text: "Put in how many days are left ([X]) and how many hours you can study each day ([Y]). Your revision plan turns into a daily schedule, with the final 2 days kept free for revision and a mock test.",
    prompt: `My exam is [X] days away and I can study [Y] hours a day. Turn your revision plan into a day-by-day timetable. Keep the last 2 days only for revision and one full practice paper.`,
  },
];


const PAST_YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
const ruled = (y0, count, x = 236, w = 300) =>
  Array.from({ length: count }, (_, i) => (
    <rect key={i} x={x} y={y0 + i * 14} width={i % 3 === 2 ? w * 0.6 : w} height="5" rx="2.5" fill="#e4ddd0" />
  ));

function KeralaPaper() {
  const serif = { fontFamily: "Georgia, 'Times New Roman', serif", fill: "var(--ink)" };
  return (
    <svg viewBox="0 0 640 440" role="img" aria-labelledby="paper-title">
      <title id="paper-title">
        A stack of Kerala SSLC Physics question papers from 2019 to 2025. The
        top paper shows the board, the year, the subject, the time and the
        total score printed on its cover.
      </title>
      {/* older papers peeking out behind, each with its year */}
      {/* oldest drawn first, so each newer sheet covers all but a 22px strip of the one behind */}
      {PAST_YEARS.map((year, i) => {
        const x = 80 + (PAST_YEARS.length - i) * 22;
        const y = 20 - (PAST_YEARS.length - i) * 2;
        return (
          <g key={year}>
            <rect x={x} y={y} width="380" height="400" rx="4" fill="#fbf8f2" stroke="#d9ccb0" />
            <text
              x={x + 380 - 7}
              y="220"
              textAnchor="middle"
              transform={`rotate(-90 ${x + 380 - 7} 220)`}
              style={{ ...serif, fontSize: 13, fontWeight: 700, fill: "var(--ink-2)" }}
            >
              {year}
            </text>
          </g>
        );
      })}
      {/* the newest paper on top (content laid out for x=140, shifted into place) */}
      <g transform="translate(-60 0)">
        <rect x="140" y="20" width="380" height="400" rx="4" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
        <text x="158" y="44" style={{ ...serif, fontSize: 11 }}>Reg. No. : ..................</text>
        <text x="158" y="60" style={{ ...serif, fontSize: 11 }}>Name : ......................</text>
        <rect x="446" y="32" width="58" height="22" rx="3" fill="none" stroke="var(--ink)" />
        <text x="475" y="47" textAnchor="middle" style={{ ...serif, fontSize: 12, fontWeight: 700 }}>SY 521</text>

        <rect x="180" y="80" width="300" height="22" rx="3" fill="var(--yellow)" opacity="0.7" />
        <text x="330" y="96" textAnchor="middle" style={{ ...serif, fontSize: 14, fontWeight: 700 }}>
          SSLC EXAMINATION, MARCH 2025
        </text>
        <text x="330" y="126" textAnchor="middle" style={{ ...serif, fontSize: 20, fontWeight: 700 }}>PHYSICS</text>
        <text x="330" y="144" textAnchor="middle" style={{ ...serif, fontSize: 12, fontStyle: "italic" }}>(English)</text>

        <text x="158" y="174" style={{ ...serif, fontSize: 12 }}>Time : 1½ Hours</text>
        <text x="502" y="174" textAnchor="end" style={{ ...serif, fontSize: 12, fontWeight: 700 }}>Total Score : 40</text>
        <text x="330" y="192" textAnchor="middle" style={{ ...serif, fontSize: 11 }}>Cool-off time : 15 Minutes</text>
        <line x1="158" y1="204" x2="502" y2="204" stroke="var(--ink)" />

        <text x="158" y="224" style={{ ...serif, fontSize: 12, fontWeight: 700 }}>Instructions to Candidates :</text>
        {ruled(234, 3, 170, 320)}

        <text x="158" y="292" style={{ ...serif, fontSize: 11, fontStyle: "italic" }}>
          Answer any 4 questions from 1 to 5. Each carries 1 score.
        </text>
        {[0, 1, 2].map((q) => (
          <g key={q}>
            <text x="158" y={318 + q * 32} style={{ ...serif, fontSize: 12 }}>{q + 1}.</text>
            {ruled(310 + q * 32, 2, 178, 310)}
          </g>
        ))}
      </g>
    </svg>
  );
}

const icon = (name, hash) =>
  `https://upload.wikimedia.org/wikipedia/commons/${hash}/Tabler-icons_${name}.svg`;


const H = ({ as: Tag = "h2", id, children }) => (
  <Tag id={id}>
    {children}
    <a href={`#${id}`} className="gz-anchor" aria-hidden="true" tabIndex={-1}>
      ★
    </a>
  </Tag>
);

// Scrollable table in the site's style. rows: arrays of cells.
const Table = ({ head, rows }) => (
  <div className="gz-table" tabIndex={0} role="region" aria-label="Table, scrollable">
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td key={j}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const STEPS = [
  ["folder", "f/f4", "Gather the papers", "Seven past years of one subject, every page clear enough to read."],
  ["upload", "e/e0", "Upload and paste", "Attach all the papers in one message, add the prompt, fill in two blanks."],
  ["table", "d/d8", "Read the answer", "You get a paper check, the patterns, a prediction table and a study order."],
  ["message-circle", "8/80", "Ask 3 follow-ups", "Turn the analysis into a mock paper, a chapter report and a daily timetable."],
];

const toc = [
  { id: "what", title: "What is the Exam Paper Analyzer?" },
  { id: "why", title: "Why does it work?" },
  { id: "map", title: "The 4 steps at a glance" },
  { id: "collect", title: "Step 1: Collect your papers" },
  { id: "collect-check", title: "Checklist before you start", sub: true },
  { id: "collect-why7", title: "Why 7 years?", sub: true },
  { id: "prompt", title: "Step 2: Upload and paste the prompt" },
  { id: "prompt-copy", title: "The prompt (copy it)", sub: true },
  { id: "results", title: "Step 3: Read what you get back" },
  { id: "results-row", title: "One row of the table", sub: true },
  { id: "results-trust", title: "No year next to it? Don’t trust it", sub: true },
  { id: "followups", title: "Step 4: Go deeper with 3 follow-ups" },
  { id: "tips", title: "Pro tips for better results" },
  { id: "faq", title: "FAQ" },
  { id: "faq-ai", title: "Does it work in Claude or Gemini?", sub: true },
  { id: "faq-free", title: "Is it free?", sub: true },
  { id: "faq-guarantee", title: "Will these questions surely come?", sub: true },
  { id: "faq-few", title: "What if I have fewer than 4 papers?", sub: true },
];

export default function ExamAnalyzerGuide() {
  return (
    <GuideLayout
      title="Exam Paper Analyzer: Find Your Likely Exam Questions with One ChatGPT Prompt (2026)"
      dek="Give ChatGPT your old question papers and one prompt. It tells you which questions keep coming back, and proves it with the years they appeared."
      date="December 21, 2026"
      iso="2026-12-21"
      read="7 min read"
      toc={toc}
    >
      <figure className="gz-figure gz-house">
        <KeralaPaper />
        <figcaption>
          Seven years of SSLC Physics papers, newest on top. Each one has the
          year printed on the cover, and that year is what lets ChatGPT prove
          its predictions.
        </figcaption>
      </figure>

      <p>
        <strong>
          With one prompt, ChatGPT reads your past question papers the way a
          sharp teacher would.
        </strong>{" "}
        Upload seven years of papers for a single subject. It goes through
        every one of them and shows you which questions return again and
        again, how many marks they usually carry, and which topics you should
        open first.
      </p>
      <p>
        Nothing is a blind guess. Each prediction lists the exact years it
        showed up in, so you can open those papers and see it for yourself.
      </p>
      <div className="gz-box">
        <p>
          <strong>Key takeaways</strong>
        </p>
        <ul>
          <li>
            <strong>You give it:</strong> seven years of question papers, as
            PDFs or sharp phone photos.
          </li>
          <li>
            <strong>You paste:</strong> the prompt below, after filling in
            your exam and subject.
          </li>
          <li>
            <strong>You get back:</strong> the questions most likely to
            appear, marks per chapter, and a study plan sorted by importance.
          </li>
          <li>
            Works in ChatGPT, Claude and Gemini. Use a fresh chat for each
            subject.
          </li>
        </ul>
      </div>

      <H id="what">What is the Exam Paper Analyzer?</H>
      <p>
        It’s one ready-made prompt that you paste into ChatGPT together with
        your old papers. Any exam that has past papers works: Kerala SSLC and
        Plus Two, CBSE, other state boards, JEE, NEET, university semester
        exams, CA, or even your school’s class tests.
      </p>
      <p>
        There’s nothing to download or install. You upload the papers, paste
        the prompt, hit send, and read what comes back.
      </p>

      <H id="why">Why does it work?</H>
      <p>
        Question papers are not as random as they feel. Boards lean on the
        same chapters year after year, ask the same types of questions, and
        now and then repeat a question word for word. Many examiners also
        keep fixed slots, like a derivation that always sits in the 5-mark
        section.
      </p>
      <p>
        You could find all this yourself by spreading seven papers on the
        floor and marking every repeat, but that takes days. The prompt hands
        that job to ChatGPT. It reports what keeps returning, how often, and
        what deserves your time first, and it writes the year beside every
        point so you can check.
      </p>

      <H id="map">The 4 steps at a glance</H>
      <ol className="gz-steps">
        {STEPS.map(([name, hash, title, text]) => (
          <li key={name}>
            <img src={icon(name, hash)} alt="" width="32" height="32" loading="lazy" />
            <strong>{title}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>

      <H id="collect">Step 1: Collect your papers</H>
      <p>
        The answer can only be as good as the papers you give it, so spend a
        few minutes getting this part right.
      </p>
      <ol>
        <li>
          <strong>Choose a single subject.</strong> Physics, Maths, Biology,
          Accountancy, whichever you want to start with. Each subject gets its
          own run of the prompt.
        </li>
        <li>
          <strong>Find that subject’s papers from the last 7 years.</strong>{" "}
          Try your school or college, the board’s official website, seniors
          who already wrote the exam, or the question banks from your tuition
          centre.
        </li>
        <li>
          <strong>Make sure they can be read.</strong> A PDF is ideal. A phone
          photo is fine too, as long as the page is flat, in focus, and no
          corner is cut off.
        </li>
        <li>
          <strong>Keep them all in one folder</strong> on your phone or
          laptop. That way you can select and upload them together in the
          next step.
        </li>
      </ol>

      <H as="h3" id="collect-check">Checklist before you start</H>
      <ul>
        <li>All papers are from one subject</li>
        <li>You have 7 papers, or at least 4</li>
        <li>No page of any paper is missing</li>
        <li>Photos are sharp, with nothing cut off</li>
        <li>The year can be read on every paper</li>
        <li>Your latest syllabus is close by</li>
      </ul>

      <H as="h3" id="collect-why7">Why 7 years?</H>
      <p>
        Seven papers give enough repeats to spot a real pattern. With only
        two or three, a question that showed up twice could just be
        coincidence, so anything under 4 papers isn’t worth trusting.
      </p>
      <div className="gz-box">
        <p>
          <strong>Keep each subject in its own chat.</strong> If Physics and
          Chemistry papers sit in the same conversation, the patterns blur
          together. Open a new chat every time you switch subjects.
        </p>
      </div>

      <H id="prompt">Step 2: Upload and paste the prompt</H>
      <ol>
        <li>
          <strong>Open ChatGPT.</strong> Claude or Gemini will do the job just
          as well.
        </li>
        <li>
          <strong>Tap the + button and attach every paper in a single
          message.</strong>{" "}
          Hold off on sending.
        </li>
        <li>
          <strong>Copy the prompt below</strong> and paste it into that same
          message, under the files.
        </li>
        <li>
          <strong>Replace the two blanks,</strong> for example{" "}
          <code>Kerala SSLC</code> and <code>Physics</code>. Now send it.
        </li>
      </ol>

      <H as="h3" id="prompt-copy">The prompt (copy it)</H>
      <p>
        Press <strong>Copy</strong>. Before sending, swap{" "}
        <code>[Exam name]</code> and <code>[Subject]</code> for your own.
      </p>
      <Code lang="Exam Paper Analyzer prompt">{PROMPT}</Code>

      <H id="results">Step 3: Read what you get back</H>
      <p>The reply comes in four sections. Here’s how to read each one:</p>
      <Table
        head={["Section", "What it tells you"]}
        rows={[
          [<strong>1. Paper check</strong>, "Which papers and years it managed to read. If one is blurry or a page is missing, it tells you instead of filling the gap with guesses."],
          [<strong>2. Patterns</strong>, "The chapters and question types that show up most, how the marks are spread across chapters, and whether the papers have been getting tougher."],
          [<strong>3. Prediction table</strong>, "Each likely question with its chapter, the years it appeared, how many papers it was in (say 4/7), the marks it usually gets, and how important it is, with a reason."],
          [<strong>4. Revision plan</strong>, "Your study order: Must Do topics first, then Should Do, and a Quick Revision list to skim right before the exam."],
        ]}
      />

      <H as="h3" id="results-row">One row of the table</H>
      <p>To give you an idea, one line of the prediction table could look like this:</p>
      <Table
        head={["Likely Question", "Chapter", "Type", "Seen In", "Freq.", "Marks", "Priority", "Why"]}
        rows={[
          [
            "Derive the lens maker’s formula",
            "Ray Optics",
            "Long answer",
            "2019, 2021, 2023, 2024",
            "4/7",
            "5",
            <strong>High</strong>,
            "Asked in 4 of the last 7 papers, for 5 marks every time",
          ],
        ]}
      />
      <p>
        <small>
          A made-up row to show the layout. Your own table is built only from
          the papers you upload.
        </small>
      </p>

      <H as="h3" id="results-trust">No year next to it? Don’t trust it</H>
      <p>
        Two lines in the prompt, “Use only the attached papers” and “write
        the years”, are there to keep the AI honest. Every prediction should
        name the papers it came from. If you spot one without years, ask
        ChatGPT which paper it found that question in.
      </p>
      <div className="gz-box">
        <p>
          <strong>Likely is not the same as certain.</strong> The prompt says
          “no guarantees” for a reason. The table shows what has come most
          often, not what the examiner will definitely ask this year. Use it
          to decide what to study first, never to decide what to leave out.
        </p>
      </div>

      <H id="followups">Step 4: Go deeper with 3 follow-ups</H>
      <p>
        Once the analysis is finished, stay in the same chat and send these
        one by one.
      </p>
      {FOLLOW_UPS.map((f) => (
        <div key={f.id} id={f.id}>
          <p>
            <strong>{f.title}.</strong> {f.text}
          </p>
          <Code lang={f.title}>{f.prompt}</Code>
        </div>
      ))}

      <H id="tips">Pro tips for better results</H>
      <ol>
        <li>
          <strong>More years, clearer patterns.</strong> Seven papers is the
          sweet spot. Below four, what looks like a pattern is often just
          chance.
        </li>
        <li>
          <strong>Check against this year’s syllabus.</strong> The prompt
          points out chapters that might have been dropped or added, but take
          a minute to confirm with the latest syllabus yourself.
        </li>
        <li>
          <strong>Re-upload papers it couldn’t read.</strong> If ChatGPT says
          a paper is unclear, send a sharper photo or the PDF of that one
          paper again.
        </li>
        <li>
          <strong>Still read the Quick Revision list.</strong> Low priority
          means a topic came up less often, not that it never comes. Skim it
          once near the end.
        </li>
        <li>
          <strong>A new chat for every subject.</strong> Starting fresh keeps
          one subject’s patterns from leaking into another’s.
        </li>
      </ol>

      <H id="faq">FAQ</H>
      <H as="h3" id="faq-ai">Does it work in Claude or Gemini?</H>
      <p>
        Yes. Nothing in the prompt is specific to ChatGPT. Any AI chat that
        can open PDFs and photos you upload will follow it the same way.
      </p>
      <H as="h3" id="faq-free">Is it free?</H>
      <p>
        Copying the prompt costs nothing. On a free plan the app may only let
        you attach a few files at a time. If that happens, split the papers
        across two messages and send the prompt with the last one.
      </p>
      <H as="h3" id="faq-guarantee">Will these questions surely come?</H>
      <p>
        No one can promise that. What you get is a list of what has come up
        most, backed by the years. Treat it as the order to study in, not a
        list to memorise while skipping everything else.
      </p>
      <H as="h3" id="faq-few">What if I have fewer than 4 papers?</H>
      <p>
        You can still run it, but see the result as a loose hint rather than
        a plan. Ask seniors or teachers for older papers before you lean on
        the priorities.
      </p>

      <div className="gz-box">
        <p>
          <strong>
            Written by{" "}
            <a
              href="https://www.instagram.com/samknows.ai/"
              target="_blank"
              rel="noopener"
            >
              samknows.ai
            </a>
          </strong>
          . Study smart, not just hard.{" "}
          <a
            href="https://www.instagram.com/samknows.ai/"
            target="_blank"
            rel="noopener"
          >
            Work with me
          </a>
          .
        </p>
      </div>
      <div className="gz-box gz-cta">
        <p>
          <strong>Ready to find your likely questions?</strong> Gather your
          papers, then grab the prompt.
        </p>
        <a className="gz-btn gz-btn--primary" href="#prompt-copy">
          Copy the prompt
        </a>
      </div>
    </GuideLayout>
  );
}
