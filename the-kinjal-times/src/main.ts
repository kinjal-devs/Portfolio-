import './styles.css';

type Page = 'front' | 'editor' | 'projects' | 'notebook' | 'contact';

const stories = [
  {
    number: '01',
    category: 'THE BUILDING DESK',
    title: 'A little calculator, a big first step',
    summary:
      'A first Python exercise that turns arithmetic into something you can make, test and improve.',
    stack: 'PYTHON · BEGINNER PROJECT',
    status: 'IN THE ARCHIVE',
    body: 'Every builder starts somewhere. This small calculator is part of a 30-project learning challenge: write the code, understand every line, then make it better.',
  },
  {
    number: '02',
    category: 'THE FUTURE OF LEARNING',
    title: 'CodeVision: making logic visible',
    summary:
      'An idea for an interactive coding space where loops, conditions and variables become easier to understand.',
    stack: 'REACT · TYPESCRIPT · LEARNING',
    status: 'IN DEVELOPMENT',
    body: 'CodeVision explores a simple question: what if learning code felt less like reading a wall of text and more like watching an idea unfold? The goal is to pair an editor with a visual explanation of what a program is doing.',
  },
  {
    number: '03',
    category: 'CAMPUS & CULTURE',
    title: 'Daylia and the everyday student',
    summary:
      'A college-focused planning concept built around the real rhythm of student life.',
    stack: 'PRODUCT DESIGN · WEB',
    status: 'IN DEVELOPMENT',
    body: 'Daylia is a student-centred planning project. Its purpose is to make everyday college organisation feel calmer and more manageable, without turning life into a rigid timetable.',
  },
  {
    number: '04',
    category: 'THE EXPERIMENTS COLUMN',
    title: 'Thirty projects, one growing skillset',
    summary:
      'A public record of small experiments, lessons learned and the confidence that comes from building independently.',
    stack: 'PYTHON · HTML · CSS · JAVASCRIPT',
    status: 'ONGOING SERIES',
    body: 'The 30 Projects Challenge is a commitment to learn by doing. Each project is a small edition in a much longer story: practise fundamentals, solve problems and gradually build without relying on step-by-step copying.',
  },
];

const app = document.querySelector<HTMLDivElement>('#app')!;
let currentPage: Page = 'front';
let articleIndex: number | null = null;
let searchTerm = '';

const pageLabels: Record<Page, string> = {
  front: 'Front page',
  editor: 'The editor',
  projects: 'Project desk',
  notebook: 'Notebook',
  contact: 'Write to us',
};

function masthead() {
  return `
    <header class="masthead">
      <div class="topline"><span>VOL. 01 &nbsp;·&nbsp; ISSUE NO. 001</span><span>AN INDEPENDENT STUDENT GAZETTE</span><span>EST. 2026</span></div>
      <div class="brand-row">
        <span class="brand-flower" aria-hidden="true">✳</span>
        <div class="brand-lockup"><p class="brand-kicker">THE LITTLE PAPER OF A BIG CURIOSITY</p><div class="brand-name">THE KINJAL TIMES</div><p class="brand-subtitle">A RECORD OF IDEAS, CODE & THE OCCASIONAL HAPPY ACCIDENT</p></div>
        <span class="brand-flower right" aria-hidden="true">✳</span>
      </div>
      <div class="edition-row"><span>THURSDAY, DECEMBER 17, 2026</span><span>PRICE: ONE GOOD IDEA</span><span>INDIA &nbsp;·&nbsp; DIGITAL EDITION</span></div>
    </header>
    <nav class="paper-nav" aria-label="Newspaper sections">
      ${(['front', 'editor', 'projects', 'notebook', 'contact'] as Page[]).map(page => `<button class="nav-link ${currentPage === page ? 'active' : ''}" data-page="${page}">${pageLabels[page]}</button>`).join('')}
      <span class="nav-note">READ ALL ABOUT IT ↴</span>
    </nav>`;
}

function footer() {
  return `<footer class="paper-footer"><span>THE KINJAL TIMES</span><span>MADE SLOWLY, WITH CURIOSITY & CARE</span><button data-page="front">BACK TO FRONT PAGE ↑</button></footer>`;
}

function frontPage() {
  return `
    <main class="paper-content">
      <div class="section-ribbon"><span>THIS WEEK'S EDITION</span><span>FIVE MINUTES OF READING. A LITTLE MORE CURIOSITY.</span><span>01 / 05</span></div>
      <section class="lead-grid">
        <div class="lead-copy">
          <p class="eyebrow">✳ &nbsp; THE COVER STORY</p>
          <h1>A student with ideas, <em>and a keyboard full of possibilities.</em></h1>
          <p class="standfirst">Meet Kinjal — curious about how things work, learning to build them, and collecting little victories along the way.</p>
          <div class="byline"><span>BY THE EDITOR</span><span>·</span><span>A WORK IN PROGRESS</span></div>
          <button class="text-link" data-page="editor">READ THE EDITOR'S NOTE <span>↗</span></button>
        </div>
        <div class="cover-art">
          <div class="art-label">A STUDY IN CURIOSITY</div>
          <div class="sun-disc"></div>
          <div class="flower-stem stem-one"></div><div class="flower-stem stem-two"></div>
          <div class="flower bloom-one">✿</div><div class="flower bloom-two">✳</div><div class="flower bloom-three">✿</div>
          <div class="art-book"><span>NOTES<br>FROM THE<br>BUILDING DESK</span><small>VOL. 01</small></div>
          <div class="art-caption">FIELD NOTES · NO. 001</div>
        </div>
      </section>
      <div class="thin-rule"></div>
      <section class="front-columns">
        <article class="column story-intro">
          <p class="eyebrow">FROM THE EDITOR'S DESK</p>
          <h2>Not an expert. An enthusiastic beginner.</h2>
          <p>I'm learning programming by making things, asking questions and occasionally breaking what I just fixed. This paper is where those experiments get a proper byline.</p>
          <button class="text-link" data-page="editor">A LITTLE MORE ABOUT ME ↗</button>
        </article>
        <article class="column featured-project">
          <p class="eyebrow">DEVELOPMENT & DISCOVERY</p>
          <span class="number-stamp">02</span>
          <h2>Thirty projects. One growing skillset.</h2>
          <p>A personal challenge to practise, experiment and become more independent with every build.</p>
          <button class="text-link" data-page="projects">VISIT THE PROJECT DESK ↗</button>
        </article>
        <article class="column brief-column">
          <p class="eyebrow">IN THIS ISSUE</p>
          <ul class="brief-list">
            <li><button data-page="projects"><b>02</b><span>Projects from the building desk</span><i>↗</i></button></li>
            <li><button data-page="notebook"><b>03</b><span>Notes, lessons & little discoveries</span><i>↗</i></button></li>
            <li><button data-page="contact"><b>04</b><span>Letters to the editor</span><i>↗</i></button></li>
          </ul>
          <div class="tiny-ad"><span>SMALL IDEAS WANTED</span><strong>Have a good one?</strong><small>Send it to the newsroom.</small></div>
        </article>
      </section>
      <div class="bottom-banner"><span>THE DAILY PRACTICE</span><strong>MAKE SOMETHING. LEARN SOMETHING. REPEAT.</strong><span>✳</span></div>
    </main>`;
}

function editorPage() {
  return `
    <main class="paper-content inner-page">
      <div class="section-ribbon"><span>PEOPLE & PURPOSE</span><span>THE EDITOR'S PROFILE</span><span>02 / 05</span></div>
      <p class="eyebrow">A NOTE FROM THE EDITOR</p>
      <h1 class="page-title">Hello, I'm Kinjal. <em>Still becoming.</em></h1>
      <div class="editor-layout">
        <div class="editor-illustration"><div class="portrait-sun"></div><div class="portrait-flower">✿</div><div class="portrait-note">A WORK<br>IN PROGRESS</div><div class="portrait-line"></div></div>
        <div class="editor-copy"><p class="dropcap">I like the moment when something that seemed complicated starts to make sense. That's what pulled me towards programming: the chance to turn a question into something real.</p><p>I'm a student exploring software development, creative problem-solving and the little details that make digital experiences feel thoughtful. I learn best by building — starting small, looking things up, making mistakes and trying again.</p><p>This portfolio takes the shape of a newspaper because I want it to feel like a collection of stories, not a list of buzzwords. Every project has a beginning, a few plot twists and something worth keeping.</p><div class="signature">Until the next edition, <span>Kinjal ✳</span></div></div>
      </div>
      <div class="quote-strip"><span>THE EDITOR'S MOTTO</span><strong>“Curiosity is a pretty good place to start.”</strong><span>— NOTES FROM THE DESK</span></div>
      <section class="three-facts"><article><span>01 / CURRENTLY</span><h3>Learning by doing</h3><p>Practising programming fundamentals through small, hands-on projects.</p></article><article><span>02 / INTERESTED IN</span><h3>Useful little things</h3><p>Software, thoughtful interfaces, creative tools and student-focused ideas.</p></article><article><span>03 / BELIEVE IN</span><h3>Progress over polish</h3><p>Understanding the why, not just getting the code to run.</p></article></section>
    </main>`;
}

function projectsPage() {
  const filtered = stories.filter(story =>
    (story.title + story.summary + story.category + story.stack)
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );
  return `
    <main class="paper-content inner-page">
      <div class="section-ribbon"><span>THE BUILDING DESK</span><span>PROJECTS, EXPERIMENTS & SIDE QUESTS</span><span>03 / 05</span></div>
      <p class="eyebrow">WORKS IN PROGRESS & PROUD LITTLE SHIPS</p>
      <h1 class="page-title">The project <em>dispatches.</em></h1>
      <div class="project-intro"><p class="standfirst">A growing archive of things I've made, things I'm making, and the lessons tucked between them.</p><label class="search-box"><span>⌕</span><input id="project-search" type="search" placeholder="Search this edition..." value="${searchTerm}" aria-label="Search projects"></label></div>
      <div class="project-list">${filtered.map((story, index) => `<article class="project-story"><div class="project-index">${story.number}</div><div class="project-body"><p class="eyebrow">${story.category}</p><h2>${story.title}</h2><p>${story.summary}</p><div class="story-meta"><span>${story.stack}</span><span class="status-tag">${story.status}</span></div></div><button class="read-story" data-story="${stories.indexOf(story)}" aria-label="Read ${story.title}">READ STORY ↗</button></article>`).join('') || '<p class="empty-state">No stories found in this edition. Try another search.</p>'}</div>
      <div class="archive-note"><span>✳</span><p>THIS ARCHIVE IS GROWING. NEW STORIES WILL APPEAR AS THE PROJECTS DO.</p><span>✳</span></div>
    </main>`;
}

function notebookPage() {
  return `
    <main class="paper-content inner-page">
      <div class="section-ribbon"><span>THE NOTEBOOK</span><span>FRAGMENTS FROM THE LEARNING PROCESS</span><span>04 / 05</span></div>
      <p class="eyebrow">MARGINALIA & FIELD NOTES</p>
      <h1 class="page-title">Things worth <em>remembering.</em></h1>
      <div class="notes-grid">
        <article class="note-card note-pink"><span>NOTE NO. 001 · ON LEARNING</span><h2>Start before you feel ready.</h2><p>The first version is allowed to be small. The important part is understanding what you made and knowing what you'd improve next.</p><i>— A reminder to self</i></article>
        <article class="note-card note-green"><span>NOTE NO. 002 · ON CODE</span><h2>Make the computer explain itself.</h2><p>When a program behaves unexpectedly, slow down. Read the output, isolate the problem and follow the logic one step at a time.</p><i>— From the debugging diary</i></article>
        <article class="note-card note-yellow"><span>NOTE NO. 003 · ON PROJECTS</span><h2>Small is a perfectly good scale.</h2><p>A calculator, a tiny page or a simple script can teach a real concept. Finish the small thing. Then let it lead to the next one.</p><i>— From the 30-project challenge</i></article>
        <article class="note-card note-paper"><span>NOTE NO. 004 · ON DESIGN</span><h2>Useful can still feel lovely.</h2><p>Good interfaces help people feel oriented. A little personality makes them memorable; clarity makes them usable.</p><i>— Design desk clipping</i></article>
      </div>
      <div class="notebook-footer"><span>END OF NOTES</span><span>MORE TO COME, IN THE NEXT ISSUE</span></div>
    </main>`;
}

function contactPage() {
  return `
    <main class="paper-content inner-page">
      <div class="section-ribbon"><span>LETTERS TO THE EDITOR</span><span>THE NEWSROOM IS OPEN</span><span>05 / 05</span></div>
      <div class="contact-layout"><div><p class="eyebrow">HAVE A NOTE FOR THE NEWSROOM?</p><h1 class="page-title">Good stories <em>start with hello.</em></h1><p class="standfirst">Have an idea, a question, or a project you'd like to talk about? I'd be happy to hear from you.</p><a class="contact-button" href="mailto:hello@example.com">WRITE A LETTER <span>↗</span></a></div><div class="contact-card"><span class="postmark">✳</span><p>THE KINJAL TIMES</p><h2>Letters<br>welcomed.</h2><div class="stamp-line"></div><small>REPLY ADDRESS<br>hello@example.com<br><br>INDIA · DIGITAL NEWSROOM</small></div></div>
      <div class="contact-bottom"><span>THANK YOU FOR READING</span><strong>UNTIL THE NEXT EDITION, TAKE CARE.</strong><span>✳</span></div>
    </main>`;
}

function render() {
  const pageContent: Record<Page, () => string> = {
    front: frontPage,
    editor: editorPage,
    projects: projectsPage,
    notebook: notebookPage,
    contact: contactPage,
  };
  app.innerHTML = `<div class="site-shell">${masthead()}${pageContent[currentPage]()}${footer()}</div>${articleIndex === null ? '' : articleModal(articleIndex)}`;
  app.querySelectorAll<HTMLButtonElement>('[data-page]').forEach(button =>
    button.addEventListener('click', () => {
      currentPage = button.dataset.page as Page;      articleIndex = null;
      searchTerm = '';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    })
  );
  app.querySelectorAll<HTMLButtonElement>('[data-story]').forEach(button =>
    button.addEventListener('click', () => {
      articleIndex = Number(button.dataset.story);
      render();
    })
  );
  app
    .querySelector<HTMLButtonElement>('[data-close-story]')
    ?.addEventListener('click', () => {
      articleIndex = null;
      render();
    });
  const search = app.querySelector<HTMLInputElement>('#project-search');
  search?.addEventListener('input', () => {
    const position = search.selectionStart;
    searchTerm = search.value;
    render();
    const next = app.querySelector<HTMLInputElement>('#project-search');
    next?.focus();
    next?.setSelectionRange(position, position);
  });
  app
    .querySelector<HTMLButtonElement>('[data-print]')
    ?.addEventListener('click', () => window.print());
}

function articleModal(index: number) {
  const story = stories[index];
  return `<div class="modal-backdrop" role="presentation"><article class="article-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" data-close-story aria-label="Close story">×</button><p class="eyebrow">${story.category} · STORY NO. ${story.number}</p><h2 id="modal-title">${story.title}</h2><p class="standfirst">${story.summary}</p><div class="thin-rule"></div><p>${story.body}</p><div class="story-meta"><span>${story.stack}</span><span class="status-tag">${story.status}</span></div><button class="text-link" data-close-story>BACK TO THE PROJECT DESK ←</button></article></div>`;
}

render();
