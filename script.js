const PHOTOS = [
  { src: "smita-field-hero.png", alt: "Smita Gupta working with people in the field", caption: "First users of AI chatbots in early 2023. Training visit to Mewat, Haryana." },
  { src: "gallery-gujarat-high-court-jhana.jpg", alt: "Group portrait with the jhana team at the Gujarat High Court", caption: "With some co-conspirators of the jhana team", mobileFit: "contain" },
  { src: "gallery-sikkim-high-court-training.jpg", alt: "Group portrait with participants at the Sikkim High Court Bar Association training", caption: "Training program delivered to the Bar Association of Sikkim High Court, 2026", mobileFit: "contain" },
  { src: "gallery-registry-staff-ai-training.jpg", alt: "Hands-on training at a court registry workstation", caption: "Hands on training of Filing and Registry Staff on usage of AI tools in Indian Courts", mobileFit: "contain" },
  { src: "gallery-gujarat-high-court-e-committee.jpg", alt: "Presentation in a meeting with the Gujarat High Court E-Committee", caption: "jhana team presenting to the E-Committee of Gujarat High Court", mobileFit: "contain" },
  { src: "gallery-extra-01.jpg", alt: "Smita Gupta gallery photo 1", caption: "Kochi 2022. Organised an AI + Justice Hackathon. Photo with sitting judges of the High Court of Kerala." },
  { src: "gallery-extra-02.jpg", alt: "Smita Gupta gallery photo 2", caption: "Presented Jugalbandi to former PM Sheikh Hasina of Bangladesh at the G20 Summit." },
  { src: "gallery-extra-03.jpg", alt: "Smita Gupta gallery photo 3", caption: "OpenNyAI Maker Residency on Grievance Redressal in collaboration with the Government of India, World Bank, and social-sector organisations." },
  { src: "gallery-extra-04.jpg", alt: "Smita Gupta gallery photo 4", caption: "At the Tech for Humanity Summit by Ashoka, in Bilbao, Spain." },
  { src: "gallery-extra-05.jpg", alt: "Smita Gupta gallery photo 5", caption: "With the course directors at the graduation ceremony, University of Queensland." },
  { src: "gallery-extra-06.jpg", alt: "Smita Gupta gallery photo 6", caption: "On the panel of the National Seminar on AI, Justice Systems and Education organised by VMLS, Jindal & CAM." },
  { src: "gallery-extra-07.jpg", alt: "Smita Gupta gallery photo 7", caption: "Presenting Jugalbandi to Satya Nadella in Mumbai. With Sameer Segal of Microsoft Research." },
  { src: "gallery-extra-08.jpg", alt: "Smita Gupta gallery photo 8", caption: "First field study on the usage of AI chatbots in the villages of Haryana." },
  { src: "gallery-extra-09.jpg", alt: "Smita Gupta gallery photo 9", caption: "With the OpenNyAI team (Agami + Thoughtworks) at the Kochi Maker Residency, in TinkerHub." },
  { src: "gallery-extra-10.jpg", alt: "Smita Gupta gallery photo 10", caption: "At the launch of the KHOJ project by HMJ Chandrachud with Prof. Rangin Tripathy of NLUO and Supriya Sankaran, Co-Founder, Agami." },
  { src: "gallery-extra-11.jpg", alt: "Smita Gupta gallery photo 11", caption: "With some of my Agamishaala community." },
  { src: "gallery-extra-13.png", alt: "Smita Gupta gallery photo 13", caption: "Presenting to the global Microsoft team on how to take the partnership forward to reach millions of citizens." },
  { src: "gallery-extra-14.jpg", alt: "Smita Gupta gallery photo 14", caption: "With co-conspirators of Microsoft and Thoughtworks in the early days of building Jugalbandi. Sometimes the only woman in the room." },
  { src: "gallery-extra-15.jpg", alt: "Smita Gupta gallery photo 15", caption: "OpenNyAI Make-a-thon. Cooking up solutions for Thailand's migrant workers populace and their legal rights." },
  { src: "gallery-extra-17.jpg", alt: "Smita Gupta gallery photo 17", caption: "Delivering a guest lecture at NLS, Bangalore." },
  { src: "gallery-extra-18.jpg", alt: "Smita Gupta presenting at the India AI Impact Summit 2026", caption: "Presented at the launch of the Meta Open Loop Program Report on Innovation, Effective Anonymization & the DPDP Act, launched at the India AI Impact Summit 2026." },
];

const WORK_ITEMS = [
  { logo: "logo-jhana.png", name: "jhana.ai", role: "Director, GovTech and Public Sector", text: "Deployed applied AI across courts, delivering 30× faster filing scrutiny at Egmore Commercial Court and 15-minute judicial dashboards at Karnataka High Court. Led business process reengineering (BPR) at Sikkim and Gujarat High Courts as Technical Product Manager.", href: "https://jhana.ai/" },
  { logo: "logo-agami.png", name: "Agami", role: "Curator, Legal AI Ecosystem", text: "Built India's largest Legal AI innovator community through events like the AI Maker Residency, tackling issues from Grievance Redressal to AI in courtrooms, alongside initiatives like Agamishaala and Data for Justice. Within Agami, co-led two flagship programs:", href: "https://www.agami.in/", highlights: [
    { name: "OpenNyAI", href: "https://opennyai.org/", text: "Co-led development of reference AI solutions and open-source legal NLP models, including JIVA, a judges' assistant that increased daily case throughput by 30%, and a SemEval 2023 benchmark-setting model built with Thoughtworks." },
    { name: "Jugalbandi", href: "https://opennyai.org/dpg/jugalbandi", text: "The first GenAI app to offer a voice-to-voice interface in Indian languages for legal information and government schemes. Led to a multi-year Microsoft collaboration, featured in Satya Nadella's Microsoft Build keynote." },
  ] },
];

const ENTRIES = [
  { tag: "Article", title: "How AI is Transforming Access to Justice in India", detail: "NLSIR Online · 2025 · with Sachin Malhan and Varun Hemachandran", type: "writing", href: "https://forum.nls.ac.in/nlsir-online-blog/how-ai-is-transforming-access-to-justice-in-india/" },
  { tag: "Chapter", title: "Technological Innovations in Law", detail: "Book chapter · Edited by Judge Anderson de Paiva Gabriel", type: "writing", href: "https://www.linkedin.com/posts/smita-gupta13_responsible-ugcPost-7205962993363300352-t8m2/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB32lcYBvIvuyqMJnvCQ1T500lMiWFspdvY" },
  { tag: "Training", title: "Workshop on AI and the Rule of Law", detail: "UNESCO and Centre for Communication Governance, NLU Delhi · Regional judicial workshop · 2024", type: "talks", href: "https://ccgdelhi.org/event/workshop-on-ai-and-the-rule-of-law" },
  { tag: "Essay", title: "Why We Need More Social Entrepreneurs Shaping AI", detail: "Ashoka on Medium · 2024 · with H. Baruchel", type: "writing", href: "https://medium.com/change-maker/why-we-need-more-social-entrepreneurs-shaping-ai-d50a330fd3eb" },
  { tag: "Guest lecture", title: "AI, Ethics & Law", detail: "Guest lecture for law students at NLSIU, Bengaluru · 2025", type: "talks" },
  { tag: "Training", title: "Leveraging AI for Justice", detail: "Training for 200+ Indian Administrative Service officers · 2023", type: "talks", href: "https://www.linkedin.com/posts/smita-gupta13_excited-to-share-that-i-had-the-distinct-ugcPost-7129378696943050752-1arf/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB32lcYBvIvuyqMJnvCQ1T500lMiWFspdvY" },
  { tag: "Presentation", title: "Jugalbandi at the G20 Summit", detail: "Presented to government delegations and media · 2023", type: "talks" },
  { tag: "Essay", title: "Open AI for Justice", detail: "Observer Research Foundation, Digital Debates · 2022 · Sachin Malhan, Smita Gupta and Saurabh Karn", type: "writing", href: "https://www.orfonline.org/research/digital-debates-cyfy-journal-2022" },
  { tag: "Research", title: "Named Entity Recognition in Indian Court Judgments", detail: "Research paper · 2022 · with P. Kalamkar and colleagues", type: "writing", href: "https://arxiv.org/abs/2211.03442" },
  { tag: "Conference", title: "Corpus for Automatic Structuring of Legal Documents", detail: "LREC · 2022 · Prathamesh Kalamkar et al.", type: "writing", href: "https://aclanthology.org/2022.lrec-1.470/" },
  { tag: "Article", title: "Who Gets to be a High Court Chief Justice in India?", detail: "Scroll.in · 2022 · with Rangin Tripathy and colleagues", type: "writing", href: "https://scroll.in/article/1033443/who-gets-to-be-a-high-court-chief-justice-in-india" },
  { tag: "Conference", title: "AI for Information Accessibility", detail: "UNESCO’s 3rd Artificial Intelligence for Information Accessibility Conference · 2022", type: "talks", href: "https://www.linkedin.com/posts/smita-gupta13_ai-law-digitalpublicgoods-share-6980833030223384576-TqKa/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB32lcYBvIvuyqMJnvCQ1T500lMiWFspdvY" },
  { tag: "Forum", text: "Represented India at the QUAD Critical and Emerging Technologies Forum, Japan, August 2024.", type: "recognition" },
  { tag: "Network", text: "Ambassador of the Global Acceptance Network / Ayra, 2024-present.", type: "recognition" },
  { tag: "Agamishaala", text: "Selected as the youngest participant at Agamishaala 2022, a justice leadership program with former judges, bureaucrats, professors, lawyers, and entrepreneurs.", type: "recognition" },
];

let activeIndex = 0;
let hoverLocked = false;

function renderWork() {
  const list = document.getElementById("work-list");
  list.innerHTML = WORK_ITEMS.map(w => `
    <div class="work-item">
      <div class="logo-wrap">
        ${w.href ? `<a href="${w.href}" target="_blank" rel="noopener"><img src="${w.logo}" alt="${w.name}"></a>` : `<img src="${w.logo}" alt="${w.name}">`}
      </div>
      <div class="body">
        <div class="role">${w.role}</div>
        <p class="text">${w.text}</p>
        ${w.highlights ? `<div class="work-highlights">${w.highlights.map(h => `
          <p><a href="${h.href}" target="_blank" rel="noopener">${h.name}</a><span class="lead"> — </span>${h.text}</p>
        `).join("")}</div>` : ""}
      </div>
    </div>
  `).join("");
}

function renderGallery() {
  const photo = PHOTOS[activeIndex];
  document.getElementById("main-photo").src = photo.src;
  document.getElementById("main-photo").alt = photo.alt;
  document.getElementById("main-caption").textContent = photo.caption;
  const mobilePhoto = document.getElementById("mobile-photo");
  mobilePhoto.src = photo.src;
  mobilePhoto.alt = photo.alt;
  mobilePhoto.style.objectFit = photo.mobileFit || "";
  document.getElementById("mobile-caption").textContent = photo.caption;

  const thumbs = document.getElementById("thumbs");
  if (!thumbs.children.length) {
    thumbs.innerHTML = PHOTOS.map((p, i) => `<button type="button" data-i="${i}"><img src="${p.src}" alt=""></button>`).join("");
    thumbs.querySelectorAll("button").forEach(btn => {
      const i = Number(btn.dataset.i);
      btn.addEventListener("mouseenter", () => { if (!hoverLocked) { activeIndex = i; renderGallery(); } });
      btn.addEventListener("click", () => { activeIndex = i; hoverLocked = true; renderGallery(); });
    });
  }
  thumbs.querySelectorAll("button").forEach((btn, i) => btn.classList.toggle("active", i === activeIndex));

  document.getElementById("mobile-photo-count").textContent = `Photo ${activeIndex + 1} of ${PHOTOS.length}`;
}

function nextPhoto() { activeIndex = (activeIndex + 1) % PHOTOS.length; renderGallery(); }
function prevPhoto() { activeIndex = (activeIndex - 1 + PHOTOS.length) % PHOTOS.length; renderGallery(); }

function renderWriting() {
  const list = document.getElementById("writing-list");
  const renderEntry = entry => `
    <li class="portfolio-index-entry">
      <span class="portfolio-index-tag">${entry.tag}</span>
      <div class="portfolio-index-title">${entry.href ? `<a href="${entry.href}" target="_blank" rel="noopener">${entry.title}<span class="sr-only"> (opens in a new tab)</span></a>` : entry.title}</div>
      <p>${entry.detail}</p>
    </li>
  `;
  const renderColumn = (kind, label, moreLabel) => {
    const entries = ENTRIES.filter(entry => entry.type === kind);
    return `
      <section class="portfolio-index-column" aria-labelledby="portfolio-${kind}-title">
        <h3 id="portfolio-${kind}-title">${label}</h3>
        <ul class="portfolio-index-list">${entries.slice(0, 2).map(renderEntry).join("")}</ul>
        <details class="portfolio-index-more">
          <summary>${moreLabel} <span class="portfolio-index-icon" aria-hidden="true"></span></summary>
          <ul class="portfolio-index-list">${entries.slice(2).map(renderEntry).join("")}</ul>
          ${kind === "writing" ? `<a class="portfolio-medium" href="https://medium.com/@guptasmita13" target="_blank" rel="noopener">Read my blog on Medium <span class="sr-only">(opens in a new tab)</span></a>` : ""}
        </details>
      </section>
    `;
  };
  list.innerHTML = `
    <div class="portfolio-index">
      ${renderColumn("writing", "Writing", "More writing")}
      ${renderColumn("talks", "Talks &amp; training", "More talks &amp; training")}
    </div>
    <details class="writing-row portfolio-recognition">
      <summary>Recognition <span class="portfolio-index-icon" aria-hidden="true"></span></summary>
      <div class="writing-content">
        ${ENTRIES.filter(entry => entry.type === "recognition").map(entry => `<div class="entry"><span class="tag">${entry.tag}</span> ${entry.text}</div>`).join("")}
      </div>
    </details>
  `;
}

document.getElementById("menu-toggle").addEventListener("click", () => {
  const nav = document.getElementById("mobile-nav");
  const open = nav.classList.toggle("open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#mobile-nav a").forEach(a => a.addEventListener("click", () => {
  document.getElementById("mobile-nav").classList.remove("open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".photo-nav-btn.prev").forEach(b => b.addEventListener("click", () => { prevPhoto(); hoverLocked = true; }));
document.querySelectorAll(".photo-nav-btn.next").forEach(b => b.addEventListener("click", () => { nextPhoto(); hoverLocked = true; }));

window.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") { nextPhoto(); hoverLocked = true; }
  if (e.key === "ArrowLeft") { prevPhoto(); hoverLocked = true; }
});

renderWork();
renderGallery();
renderWriting();
