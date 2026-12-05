// One-off SEO implementation. Run from ORD: node tools/seo.js   (idempotent: re-run safe)
const fs = require('fs'), path = require('path');
const R = __dirname, SITE = 'https://thiranex.org', TODAY = '2026-12-05';
const rd = f => fs.readFileSync(path.join(R, f), 'utf8'), wr = (f, c) => fs.writeFileSync(path.join(R, f), c);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const REG = 'https://www.thiranex.in/register.html';

const NOTE = 'Thiranex EduTech LLP is registered as an employer on the AICTE National Internship Portal. That registration is not AICTE approval or accreditation of Thiranex programmes or certificates, and Thiranex is not affiliated with or endorsed by AICTE. Independent Thiranex internships are free to apply; a completely optional ₹100 administrative fee is available. The completion certificate is issued by Thiranex.';

// ---------- location data ----------
const idx = rd('index.html');
const states = [...idx.matchAll(/href="internships-in-([^"]+)\.html" class="location-state-link">([^<]+)</g)].map(m => [m[1], m[2]]);
const stateSet = new Set(states.map(s => s[0]));
const stateCtx = {
  'andaman-nicobar': 'Local in-person options are limited across the islands, so remote internships are a practical way for students to gain project experience.',
  'andhra-pradesh': 'Visakhapatnam, Vijayawada and Tirupati host many engineering and degree colleges whose students look for project-based, remote-friendly internships.',
  'arunachal-pradesh': 'Students in hill districts often face connectivity and distance barriers to city internships, which makes online, self-paced programmes useful.',
  'assam': 'Guwahati is the main education and IT centre of the Northeast, and online internships help students from other districts take part too.',
  'bihar': 'With a very large student population and Patna as the main education hub, online internships open technology practice to students outside metro cities.',
  'chandigarh': 'The Chandigarh tricity area has a dense cluster of engineering and polytechnic colleges, with students seeking certificate-backed project work.',
  'chhattisgarh': 'Raipur and Bhilai have established technical colleges, and remote internships let students gain practice without relocating.',
  'delhi': 'Delhi NCR students have access to many colleges and a large tech job market, so a project portfolio helps applicants stand out.',
  'goa': 'Goa has a smaller tech sector, so students benefit from remote internships that connect them to projects beyond the state.',
  'gujarat': 'Ahmedabad, Gandhinagar and Surat have strong engineering and business ecosystems, with many students seeking early practical experience.',
  'haryana': 'Gurugram and Faridabad sit inside the NCR tech corridor, and students from Haryana colleges often look for certificate-based internships.',
  'himachal-pradesh': 'Students in hill towns benefit from internships that need only a laptop and an internet connection.',
  'jammu-and-kashmir': 'Remote internships help students in Jammu and Srinagar valleys build skills regardless of local placement opportunities.',
  'jharkhand': 'Ranchi, Jamshedpur and Dhanbad have established technical institutes, and online programmes widen access for students in other districts.',
  'karnataka': 'Bengaluru is a major national technology hub, and students across Karnataka look for internships that build a credible project record.',
  'kerala': 'Kerala has a high proportion of graduates and growing technology parks in Thiruvananthapuram and Kochi, so portfolio-ready internships are in demand.',
  'ladakh': 'Seasonal connectivity and distance make flexible, online internships especially useful for students in Leh and Kargil.',
  'lakshadweep': 'With very few local in-person options, remote internships are often the most realistic route to practical technology experience.',
  'madhya-pradesh': 'Indore and Bhopal have a growing college and start-up base, and students look for internships that fit around their semester schedule.',
  'maharashtra': 'Mumbai and Pune host large engineering and IT employer bases, and many students search for certificate internships alongside college.',
  'manipur': 'Online internships help Imphal and district students gain project experience without travelling to metro cities.',
  'meghalaya': 'Shillong is the education centre of the state, and remote programmes extend access to students in other districts.',
  'mizoram': 'Aizawl has a strong literacy rate and a young student population seeking flexible, remote learning options.',
  'nagaland': 'Kohima and Dimapur students can use remote internships to build technology skills without relocating.',
  'odisha': 'Bhubaneswar is a growing IT and education hub, with many engineering colleges whose students seek project-based internships.',
  'puducherry': 'A compact union territory with several engineering colleges, where students often combine local study with remote internships.',
  'punjab': 'Colleges around Ludhiana, Mohali and Amritsar produce many engineering graduates who look for early practical experience.',
  'rajasthan': 'Jaipur, Kota and Jodhpur have large student populations, and remote internships let them add project work to their resumes.',
  'sikkim': 'Hill-region distances make online, self-paced internships a convenient option for students in Gangtok and nearby areas.',
  'tamil-nadu': 'Tamil Nadu has one of the largest concentrations of engineering colleges in India, with IT corridors in Chennai and Coimbatore, so students actively seek practical internships.',
  'telangana': 'Hyderabad is a major technology and pharma hub, and students across Telangana look for project experience that employers recognise.',
  'tripura': 'Agartala students can use online internships to access technology practice beyond local opportunities.',
  'uttar-pradesh': 'UP has one of the country\'s largest student populations, with strong college clusters around Lucknow, Noida and Kanpur.',
  'uttarakhand': 'Dehradun and Haridwar have many technical institutes, and remote programmes help students in hill districts take part.',
  'west-bengal': 'Kolkata has long-standing engineering and science institutions, and students across the state look for project-based internships.',
  'dadra-nagar-haveli': 'A small union territory where online internships offer broader project exposure than local options.',
  'daman-diu': 'A small union territory where remote internships give students access to technology projects beyond the region.'
};
const cityCtx = {
  chennai: 'Chennai has an established IT corridor along OMR and Guindy and is home to many engineering institutions, including Anna University-affiliated colleges.',
  coimbatore: 'Coimbatore is known for its engineering colleges and manufacturing industry, and its students often pair core engineering with software skills.',
  madurai: 'Madurai is a major education and commerce city in southern Tamil Nadu, with students who often look beyond local options through remote programmes.',
  tiruchirappalli: 'Tiruchirappalli (Trichy) is home to NIT Tiruchirappalli and many engineering colleges, with a strong student community.',
  salem: 'Salem has a mix of engineering colleges and industry, and its students often use online internships for exposure to software projects.',
  bengaluru: 'Bengaluru is widely regarded as India\'s technology capital, so students here compare internships against a highly competitive local market.',
  hyderabad: 'Hyderabad\'s HITEC City and surrounding areas host many technology companies, and students look for project work that supports campus placements.',
  mumbai: 'Mumbai\'s finance, media and technology sectors attract a large student population searching for flexible internships beside long college commutes.',
  pune: 'Pune has large IT parks and one of the densest clusters of universities and engineering colleges in India.',
  delhi: 'Delhi hosts major universities and institutes, and students across the NCR compete for early-career opportunities.'
};
const cityNames = { chennai: 'Chennai', coimbatore: 'Coimbatore', madurai: 'Madurai', tiruchirappalli: 'Tiruchirappalli (Trichy)', salem: 'Salem', bengaluru: 'Bengaluru', hyderabad: 'Hyderabad', mumbai: 'Mumbai', pune: 'Pune', delhi: 'Delhi' };
const cityState = { chennai: 'tamil-nadu', coimbatore: 'tamil-nadu', madurai: 'tamil-nadu', tiruchirappalli: 'tamil-nadu', salem: 'tamil-nadu', bengaluru: 'karnataka', hyderabad: 'telangana', mumbai: 'maharashtra', pune: 'maharashtra', delhi: 'delhi' };

// ---------- shell ----------
const shell = ({ file, title, desc, h1, crumbs, body, type = 'WebPage', extraLd = [], date }) => {
  const url = `${SITE}/${file === 'index.html' ? '' : file}`;
  const bc = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: c[1] ? SITE + '/' + c[1] : url })) };
  const page = { '@context': 'https://schema.org', '@type': type, headline: h1, name: title, description: desc, url, inLanguage: 'en-IN', ...(type === 'Article' ? { datePublished: date || TODAY, dateModified: TODAY, author: { '@type': 'Organization', name: 'Thiranex EduTech LLP', url: SITE + '/' }, publisher: { '@type': 'Organization', name: 'Thiranex EduTech LLP', logo: { '@type': 'ImageObject', url: SITE + '/logo.png' } }, mainEntityOfPage: url, image: SITE + '/hero-image.webp' } : { isPartOf: { '@type': 'WebSite', name: 'THIRANEX EduTech LLP', url: SITE + '/' } }) };
  const ld = [bc, page, ...extraLd].map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const crumbHtml = crumbs.map((c, i) => i < crumbs.length - 1 ? `<a href="${c[1]}">${esc(c[0])}</a>` : `<span aria-current="page">${esc(c[0])}</span>`).join(' &rsaquo; ');
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
<link rel="canonical" href="${url}" />
<link rel="icon" type="image/png" href="favicon.png" /><meta name="theme-color" content="#052E2B" />
<meta property="og:type" content="${type === 'Article' ? 'article' : 'website'}" /><meta property="og:url" content="${url}" />
<meta property="og:site_name" content="THIRANEX EduTech LLP" /><meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(desc)}" /><meta property="og:image" content="${SITE}/hero-image.webp" /><meta property="og:locale" content="en_IN" />
<meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(desc)}" /><meta name="twitter:image" content="${SITE}/hero-image.webp" />
<link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="style.css" />
${ld}
</head>
<body>
<header class="site-header" id="top"><nav class="navbar container" aria-label="Primary Navigation">
<a href="index.html" class="brand" aria-label="THIRANEX EduTech LLP Home"><img src="logo.png" alt="Thiranex EduTech LLP logo" class="brand-logo" height="44" width="160" /></a>
<ul class="nav-links seo-nav"><li><a href="index.html" class="nav-link">Home</a></li><li><a href="aicte-internship.html" class="nav-link">AICTE Portal Guide</a></li><li><a href="online-internship-for-students.html" class="nav-link">Online Internships</a></li><li><a href="guides.html" class="nav-link">Guides</a></li></ul>
<div class="nav-actions"><a href="${REG}" class="btn btn-primary btn-nav" target="_blank" rel="noopener noreferrer">Student Registration</a></div>
</nav></header>
<main>
<div class="container"><nav class="breadcrumb" aria-label="Breadcrumb">${crumbHtml}</nav></div>
<section class="section"><div class="container prose">
<h1 class="section-title">${esc(h1)}</h1>
${body}
<p class="aicte-clarification"><strong>Transparency note:</strong> ${esc(NOTE)}</p>
<p><a class="btn btn-primary btn-lg" href="${REG}" target="_blank" rel="noopener noreferrer">Register for a Free Internship</a></p>
</div></section>
</main>
<footer class="site-footer"><div class="container"><div class="footer-bottom">
<p>&copy; 2026 THIRANEX EduTech LLP. All rights reserved. | <a href="index.html">Home</a> &middot; <a href="guides.html">Guides</a> &middot; <a href="about-thiranex.html">About</a> &middot; <a href="contact.html">Contact</a></p>
<p><a href="https://www.thiranex.in/privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a> &middot; <a href="https://www.thiranex.in/terms.html" target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</a></p>
</div></div></footer>
<script src="script.js" defer></script>
</body></html>
`;
};
const faq = items => `<h2>Frequently asked questions</h2>` + items.map(([q, a]) => `<h3>${esc(q)}</h3><p>${a}</p>`).join('\n');
const related = links => `<h2>Related pages</h2><ul class="link-list">` + links.map(([t, h]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('') + '</ul>';

// ---------- new pages ----------
const pages = [];
const P = (o) => pages.push(o);
const DOMS = 'Web Development, Full Stack Development, Python, Java, Artificial Intelligence, Machine Learning, Data Analytics, Cloud Computing, Cybersecurity, UI/UX Design, Digital Marketing and Software Development';

P({ file: 'aicte-internship.html', title: 'AICTE Internship Portal Guide for Students (2026) | Thiranex', desc: 'How the AICTE National Internship Portal works, how to register and apply, eligibility, and how portal listings differ from independent Thiranex internships.', h1: 'AICTE Internship: Complete Guide to the National Internship Portal (2026)', crumbs: [['Home', 'index.html'], ['AICTE Internship Guide']], type: 'Article',
  body: `<p>Searching for an "AICTE internship" usually means one of two things: finding internship listings on the <strong>AICTE National Internship Portal</strong>, or finding a programme that is itself "AICTE approved". These are different, and mixing them up is the most common mistake students make. This guide explains the difference so you can apply with confidence.</p>
<h2>What is the AICTE National Internship Portal?</h2>
<p>The portal at <a href="https://internship.aicte-india.org/" target="_blank" rel="noopener noreferrer">internship.aicte-india.org</a> is an official platform where organisations (employers) post internship opportunities and students apply to them. AICTE hosts the platform; each internship is created, run and certified by the posting organisation.</p>
<h2>Portal listing vs. approval vs. accreditation</h2>
<table class="seo-table"><thead><tr><th>Term</th><th>What it means</th></tr></thead><tbody>
<tr><td>Registered employer on the portal</td><td>An organisation has been accepted to post internships on the portal. This is Thiranex's status.</td></tr>
<tr><td>Internship listing</td><td>A specific opening posted by an employer. Terms such as duration and stipend are set in that listing.</td></tr>
<tr><td>AICTE approval / accreditation</td><td>A separate formal status for institutions and programmes. Thiranex does <strong>not</strong> claim this for its own programmes or certificates.</td></tr></tbody></table>
<h2>How to apply on the portal</h2>
<ol><li>Create a student profile on the AICTE internship portal and complete your details.</li><li>Browse listings by domain, location and mode (online or on-site).</li><li>Read each listing's eligibility, duration and terms before applying.</li><li>Apply and track your application status on the portal.</li></ol>
<h2>Who can apply?</h2>
<p>Eligibility is set by each listing, but internships on the portal are generally aimed at students in technical and higher education, including engineering, diploma and degree students. Always check the specific listing.</p>
<h2>Thiranex and the AICTE portal</h2>
<p>Thiranex EduTech LLP is registered as an employer on the portal and also offers independent, free online internships directly through <a href="index.html">thiranex.org</a> across ${DOMS}. Opportunities posted through the portal follow the portal's process; independent Thiranex internships follow Thiranex's own process and certificate.</p>
${faq([['Is every Thiranex internship AICTE approved?', 'No. Thiranex is a registered employer on the AICTE National Internship Portal. Only openings posted through that portal fall under its process; independent Thiranex programmes are not AICTE-approved programmes.'], ['Is the AICTE internship free?', 'It depends on the listing. Check the terms of each portal listing. Independent Thiranex internships are free to apply.'], ['Will I get a certificate?', 'Certificates are issued by the organisation running the internship, after you complete the required work. Thiranex issues its own completion certificate for its internships.'], ['Can first-year students apply?', 'Eligibility is defined per listing. Check the listing or the Thiranex registration page for current requirements.']])}
${related([['Free Internship with Certificate', 'free-internship-with-certificate.html'], ['Online Internship for Students', 'online-internship-for-students.html'], ['Internships for CSE students', 'internship-for-cse-students.html'], ['AICTE Internship Portal: Student Guide (article)', 'aicte-internship-portal-student-guide.html']])}` });

const landing = (file, h1, title, desc, intro, points, extra, rel) => P({ file, title, desc, h1, crumbs: [['Home', 'index.html'], [h1.split(':')[0]]],
  body: `<p>${intro}</p><h2>What to expect</h2><ul>${points.map(p => `<li>${p}</li>`).join('')}</ul>${extra}${related(rel)}` });
const commonRel = [['AICTE internship guide', 'aicte-internship.html'], ['Internship guides', 'guides.html'], ['Internships by state', 'index.html#locations']];
landing('online-internship-for-students.html', 'Online Internship for Students in India', 'Online Internship with Certificate Free for Students | Thiranex', 'Free online internships for engineering, diploma and college students in India. Work from home, project-based, with a completion certificate from Thiranex.',
  'An online internship lets you gain practical experience from home, on your own schedule, alongside classes. Thiranex offers free, project-based online internships for students and freshers across India.',
  [`Twelve domains: ${DOMS}.`, 'Fully remote: you need a laptop and an internet connection.', 'Project work you can add to your resume and GitHub.', 'A completion certificate from Thiranex after finishing the required work.', 'No application fee. A completely optional ₹100 administrative fee is available.'],
  faq([['Who can join an online internship?', 'Engineering, diploma, degree and postgraduate students and freshers. Specific requirements are shown at registration.'], ['How much time will it need?', 'It is designed to fit around college. Duration and workload are shown for each domain at registration.'], ['Is it really free?', 'There is no application or registration fee. Thiranex charges a completely optional administrative fee of ₹100, which is not required to apply or take part.']]), [['Free internship with certificate', 'free-internship-with-certificate.html'], ['Virtual vs offline internship', 'virtual-vs-offline-internship.html'], ...commonRel]);
landing('free-internship-with-certificate.html', 'Free Internship with Certificate for College Students', 'Free Internship with Certificate Online for College Students | Thiranex', 'Join a free online internship and earn a Thiranex completion certificate by completing project work. For engineering, diploma and college students across India.',
  'Many students want an internship they can show on a resume. Thiranex internships are free to apply, and students who complete the required project work receive a completion certificate issued by Thiranex.',
  ['No fee to apply or register. A completely optional ₹100 administrative fee is available.', 'Certificate issued after you complete the assigned work, not on registration alone.', 'Real project output you can link to on your resume.', 'Certificate is issued by Thiranex; it is not an AICTE or university certificate.'],
  `<h2>How to make the certificate count</h2><p>Employers care more about what you built than the certificate itself. Keep your code in a public repository, write a short README explaining the problem and your approach, and list the project under Experience or Projects on your resume.</p>` + faq([['Is the certificate AICTE approved?', 'No. It is issued by Thiranex. Thiranex is a registered employer on the AICTE National Internship Portal, which is not the same as AICTE approving this certificate.'], ['Do I need to pay for the certificate?', 'Thiranex internships are free to apply. Check the registration page for the current terms.']]), [['Online internships for students', 'online-internship-for-students.html'], ['How to build a resume with internships', 'how-to-build-resume-through-internships.html'], ...commonRel]);
landing('internship-for-cse-students.html', 'Internship for CSE Students', 'Internship for CSE Students: Free Online Options | Thiranex', 'Free online internships for Computer Science and IT students: web, full stack, Python, Java, AI/ML, data analytics, cloud and cybersecurity.',
  'Computer Science and IT students are expected to show practical skills, not just marks. A well-chosen internship gives you project experience in the stack you want to work in.',
  ['Software tracks: Web, Full Stack, Python, Java and Software Development.', 'Data tracks: AI, ML and Data Analytics.', 'Infrastructure tracks: Cloud Computing and Cybersecurity.', 'Remote and flexible; suitable from early semesters.'],
  `<h2>Choosing a track</h2><p>If you enjoy building interfaces, start with web or full stack. If you like data and maths, pick Python with Data Analytics, then ML. If you are curious about systems and security, try Cloud or Cybersecurity. Pick one track and finish a project in it before moving to another.</p>`, [['Python internship', 'python-internship.html'], ['Full stack internship', 'full-stack-development-internship.html'], ['AI & ML internship', 'ai-ml-internship.html'], ...commonRel]);
landing('python-internship.html', 'Python Internship for Students', 'Python Internship for Students: Free & Online | Thiranex', 'A free online Python internship for beginners and CS students, with practical projects and a Thiranex completion certificate.',
  'Python is a common first language for automation, data and AI work. A Python internship helps you move from tutorials to finished, explainable projects.',
  ['Beginner-friendly: basic programming knowledge is enough to start.', 'Project work in scripting, data handling and small applications.', 'Pairs well with Data Analytics and Machine Learning tracks.', 'Free to apply; completion certificate from Thiranex.'],
  faq([['Do I need prior experience?', 'Basic familiarity with programming concepts helps. Requirements are listed at registration.']]), [['AI & ML internship', 'ai-ml-internship.html'], ['Internship for CSE students', 'internship-for-cse-students.html'], ...commonRel]);
landing('ai-ml-internship.html', 'AI & ML Internship for Students', 'AI and Machine Learning Internship for Students | Thiranex', 'Free online AI and Machine Learning internships for students: model-building projects, data handling and a Thiranex completion certificate.',
  'AI and ML internships are among the most searched by engineering students. Employers look for evidence that you can prepare data, train a model and explain its results, so project depth matters more than the number of courses taken.',
  ['Separate Artificial Intelligence and Machine Learning domains.', 'Hands-on work with datasets, model training and evaluation.', 'Python knowledge recommended before starting.', 'Free to apply; completion certificate from Thiranex.'],
  `<h2>Tip</h2><p>Document your project: the problem, dataset, method, metric and what you would improve. That write-up is what interviewers ask about.</p>`, [['Python internship', 'python-internship.html'], ['Internship for CSE students', 'internship-for-cse-students.html'], ...commonRel]);
landing('full-stack-development-internship.html', 'Full Stack Development Internship', 'Full Stack Development Internship (Free, Online) | Thiranex', 'Free online full stack development internship for students: build front-end and back-end projects and earn a Thiranex completion certificate.',
  'Full stack development covers both the interface users see and the server logic behind it. An internship in this area gives you one end-to-end project that demonstrates both.',
  ['Front-end and back-end project work.', 'Suitable for students who know HTML, CSS and basic programming.', 'Builds a deployable portfolio project.', 'Free to apply; completion certificate from Thiranex.'],
  '', [['Web development internship', 'online-internship-for-students.html'], ['Internship for CSE students', 'internship-for-cse-students.html'], ...commonRel]);

// ---------- articles ----------
const articles = [
  { file: 'how-to-find-free-internships-in-india.html', h1: 'How to Find Free Internships in India in 2026', title: 'How to Find Free Internships in India in 2026 | Thiranex', desc: 'A practical guide to finding genuine free internships in India: where to look, how to spot scams, and how to apply as a student.', kw: 'free internship',
    body: `<p>A free internship should cost you nothing to apply for and should give you real work to do. Here is a practical way to find and judge them.</p><h2>Where to look</h2><ul><li>The <a href="aicte-internship.html">AICTE National Internship Portal</a> for listings from registered employers.</li><li>Your college placement cell and department notice boards.</li><li>Company career pages and LinkedIn, filtered for "internship" and "remote".</li><li>Skill platforms such as Thiranex that offer <a href="free-internship-with-certificate.html">free internships with a certificate</a>.</li></ul><h2>How to spot a poor offer</h2><ul><li>It asks for a compulsory or undisclosed fee to "reserve" your seat or release a certificate. Any fee should be optional or clearly explained upfront.</li><li>No description of tasks, mentors or outputs.</li><li>A guarantee of a job or a high stipend with no process.</li></ul><h2>How to apply</h2><ol><li>Pick one domain you can show projects in.</li><li>Prepare a one-page resume and a GitHub link.</li><li>Apply to 10 to 15 relevant openings, not 100 random ones.</li><li>Follow up politely after a week.</li></ol><h2>Free does not mean low value</h2><p>What matters is what you can show afterwards: code, a deployed project, a written report. Choose internships that produce those.</p>` },
  { file: 'aicte-internship-portal-student-guide.html', h1: 'AICTE Internship Portal: Student Guide', title: 'AICTE Internship Portal: Student Guide | Thiranex', desc: 'Step-by-step student guide to the AICTE internship portal: registration, applying, what to check in a listing, and common mistakes.', kw: 'AICTE internship portal',
    body: `<p>The AICTE National Internship Portal is where registered organisations post internships and students apply. This guide covers the practical steps. For the difference between portal listing and approval, read the <a href="aicte-internship.html">AICTE internship overview</a>.</p><h2>Step 1: Prepare</h2><p>Keep your college details, a short resume and your skills list ready.</p><h2>Step 2: Register and complete your profile</h2><p>Use your real name and college details; mismatches cause problems later.</p><h2>Step 3: Filter listings</h2><p>Filter by domain and mode. Online listings are easier to combine with classes.</p><h2>Step 4: Read each listing carefully</h2><ul><li>Duration and expected hours</li><li>Whether it is paid or unpaid</li><li>Who issues the certificate</li><li>Who the organisation is</li></ul><h2>Step 5: Apply and follow up</h2><p>Apply to several relevant listings and track status on the portal.</p><h2>Common mistakes</h2><ul><li>Assuming every listing is "AICTE approved". The portal hosts listings; each employer is responsible for its programme.</li><li>Applying without reading eligibility.</li><li>Ignoring email notifications.</li></ul><p>Thiranex also offers <a href="online-internship-for-students.html">independent online internships</a> directly.</p>` },
  { file: 'virtual-vs-offline-internship.html', h1: 'Virtual vs Offline Internship: Which Is Better?', title: 'Virtual vs Offline Internship: Which Should You Choose? | Thiranex', desc: 'Compare virtual and offline internships on cost, flexibility, learning and networking, and decide which suits your situation.', kw: 'virtual internship',
    body: `<p>Neither format is always better. The right choice depends on your location, schedule and goal.</p><table class="seo-table"><thead><tr><th>Factor</th><th>Virtual</th><th>Offline</th></tr></thead><tbody><tr><td>Cost</td><td>No travel or relocation</td><td>Travel, possibly housing</td></tr><tr><td>Flexibility</td><td>High; fits around classes</td><td>Fixed hours</td></tr><tr><td>Networking</td><td>Needs effort online</td><td>Easier, face to face</td></tr><tr><td>Access</td><td>Anywhere with internet</td><td>Limited to your city</td></tr></tbody></table><h2>Choose virtual if</h2><p>You live outside a major tech city, have a full class schedule, or want to try a domain cheaply. See <a href="online-internship-for-students.html">online internships for students</a>.</p><h2>Choose offline if</h2><p>You want office exposure, mentoring in person, or a company offers a pre-placement route.</p><h2>Best of both</h2><p>Start with a virtual project to build a portfolio, then use it to apply for offline roles.</p>` },
  { file: 'how-to-build-resume-through-internships.html', h1: 'How to Build Your Resume Through Internships', title: 'How to Build Your Resume Through Internships | Thiranex', desc: 'Turn internship work into resume content: how to write bullets, show projects and present certificates honestly.', kw: 'internship resume',
    body: `<p>An internship helps your resume only if you describe what you did clearly.</p><h2>Write results, not duties</h2><p>Weak: "Worked on Python." Better: "Built a Python script that cleaned a 50,000-row dataset and cut manual preparation time." Only include numbers you can verify.</p><h2>Structure</h2><ul><li>Role, organisation, dates</li><li>2 to 3 bullets: action, tool, result</li><li>Link to code or demo</li></ul><h2>Projects section</h2><p>Add the internship project separately with a link to a README that explains the problem and approach.</p><h2>Present certificates honestly</h2><p>List the certificate as issued by the organisation. Do not imply approval from a regulator unless it is stated on the document. See <a href="free-internship-with-certificate.html">free internship with certificate</a>.</p><h2>Keep it to one page</h2><p>Fresh graduates rarely need more.</p>` }
];
articles.forEach(a => P({ ...a, crumbs: [['Home', 'index.html'], ['Guides', 'guides.html'], [a.h1]], type: 'Article' }));

// ---- pages driven by real Search Console queries (thiranex.in data) ----
const more = [];
const M = (file, h1, title, desc, crumb, body) => { const o = { file, h1, title, desc, crumbs: [['Home', 'index.html'], [crumb]], body }; more.push(o); P(o); };
const trio = [['Free internship with certificate', 'free-internship-with-certificate.html'], ['AICTE internship guide', 'aicte-internship.html'], ['Is Thiranex genuine? Read the facts', 'is-thiranex-internship-real-or-fake.html']];
M('is-thiranex-internship-real-or-fake.html', 'Is Thiranex Internship Real or Fake? Yes, 100% Genuine', 'Is Thiranex Internship Real or Fake? Yes, 100% Genuine and Free | Thiranex', 'Yes, Thiranex is a 100% genuine internship platform: free to apply, real project work and a completion certificate. Facts, what we do not claim, and how to verify.', 'Is Thiranex real?',
  `<p class="aicte-clarification"><strong>Short answer: Yes. Thiranex is a 100% genuine internship platform.</strong> THIRANEX EduTech LLP offers real, free, project-based online internships, does not charge students to apply (a completely optional ₹100 administrative fee is available), and issues a completion certificate after the work is done.</p><p>Students often search "is Thiranex internship real or fake", and it is a sensible question to ask about <em>any</em> internship provider. Here are the facts that back this up, and a checklist you can use to verify us or anyone else.</p>
<h2>Why Thiranex is genuine</h2><ul><li>It is a registered business, THIRANEX EduTech LLP, with a working support email.</li><li>It is a registered employer on the AICTE National Internship Portal, which you can check on the portal.</li><li>Applying, registering and joining are free. The only charge is a completely optional ₹100 administrative fee, disclosed openly here.</li><li>You do real project work, and the certificate follows completion.</li></ul><h2>What Thiranex is</h2><ul><li><strong>Legal name:</strong> THIRANEX EduTech LLP, an education-technology and skill-development company serving students in India.</li><li><strong>What it offers:</strong> free, online, project-based internships in ${DOMS}.</li><li><strong>Contact:</strong> <a href="mailto:info@thiranex.in">info@thiranex.in</a>.</li><li><strong>AICTE status:</strong> registered as an employer on the <a href="https://internship.aicte-india.org/" target="_blank" rel="noopener noreferrer">AICTE National Internship Portal</a>. You can check that on the portal itself.</li></ul>
<h2>What Thiranex does not claim</h2><ul><li>Its independent internships and certificates are <strong>not AICTE-approved</strong> and not government internships.</li><li>It does not guarantee jobs or placement.</li><li>It does not make any payment compulsory. The ₹100 administrative fee is completely optional.</li></ul>
<h2>How to verify any internship provider</h2><ol><li>Be wary of compulsory or undisclosed fees. Thiranex\'s ₹100 administrative fee is completely optional and stated openly.</li><li>Check the provider's legal name and registration (for LLPs, the MCA company/LLP master data; for MSME, the Udyam registration).</li><li>Check the claimed AICTE listing on the AICTE portal, not on the provider's own page.</li><li>Read who issues the certificate. A certificate from a private company is only as valuable as the work behind it.</li><li>Look for real output: a project, code, a report you can show an interviewer.</li></ol>
<p>The value of a free internship comes from what you build in it, not from the certificate alone.</p>
${faq([['Does Thiranex ask for money?', 'Applying is free. Thiranex charges a completely optional administrative fee of ₹100; you do not have to pay it to apply or take part.'], ['Is the certificate AICTE or government approved?', 'No. It is issued by Thiranex after you complete the required work.'], ['How do I contact Thiranex?', 'Email info@thiranex.in.']])}${related(trio)}`);
M('free-internship-certificate-online.html', 'Free Internship Certificate Online: How It Works', 'Free Internship Certificate Online (Apply Free) | Thiranex', 'How to get a free online internship certificate: eligibility, work required, and what the certificate is and is not.', 'Free internship certificate online',
  `<p>Many students look for a "free internship certificate online" or "instant internship certificate". A certificate that is given without any work has little value, and employers know it. Thiranex issues a completion certificate <strong>after you complete the assigned project work</strong>.</p><h2>How it works</h2><ol><li>Register for free and choose a domain.</li><li>Complete the project work for that domain.</li><li>Receive a completion certificate issued by Thiranex.</li></ol><h2>What the certificate is</h2><p>A completion certificate from a private skill-development company. It is not an AICTE, government or university certificate.</p><h2>Make it useful</h2><p>Upload your project to GitHub, add a README, and list the project and certificate on your resume. See <a href="how-to-build-resume-through-internships.html">how to build your resume through internships</a>.</p>${faq([['Is it instant?', 'No. The certificate follows completion of the required work.'], ['Is there a fee?', 'There is no fee to apply. A completely optional ₹100 administrative fee is available.'], ['Can I get it without working?', 'No, and you should be wary of any provider that offers that.']])}${related([['Virtual internship with certificate', 'virtual-internship-with-certificate-free.html'], ...trio])}`);
M('virtual-internship-with-certificate-free.html', 'Free Virtual Internship with Certificate', 'Free Virtual Internship with Certificate for Students | Thiranex', 'Join a free virtual internship with certificate: remote project work in tech domains for engineering, BCA and college students across India.', 'Virtual internship with certificate',
  `<p>A virtual internship is done entirely online. You get tasks, build a project and submit it from home. Thiranex's virtual internships are free to apply and are open to engineering, BCA, diploma and college students.</p><h2>Domains</h2><p>${DOMS}.</p><h2>Virtual vs offline</h2><p>See our comparison: <a href="virtual-vs-offline-internship.html">virtual vs offline internship</a>.</p>${faq([['Do I need to attend anywhere?', 'No. It is fully online.'], ['What do I need?', 'A laptop, internet connection and basic knowledge of your chosen domain.']])}${related([['Online internship for students', 'online-internship-for-students.html'], ['Free internship certificate online', 'free-internship-certificate-online.html'], ...trio])}`);
M('internship-for-bca-students.html', 'Internship for BCA Students (Free, Online)', 'Internship for BCA Students: Free Online with Certificate | Thiranex', 'Free online internships for BCA and MCA students: web, Python, Java, data analytics and more, with a Thiranex completion certificate.', 'BCA internship',
  `<p>BCA and MCA students are often asked for project experience in placements. An online internship lets you build it without leaving your college schedule.</p><h2>Good tracks for BCA students</h2><ul><li><strong>Web Development / Full Stack</strong> for application building.</li><li><strong>Python and Data Analytics</strong> for data-focused roles.</li><li><strong>Java</strong> for software development roles.</li></ul>${faq([['Can first-year BCA students join?', 'Requirements are shown at registration; start with a beginner-friendly track.']])}${related([['Internship for CSE students', 'internship-for-cse-students.html'], ['Python internship', 'python-internship.html'], ...trio])}`);
M('cyber-security-internship-free.html', 'Free Cyber Security Internship for Students', 'Free Cyber Security Internship (Online) with Certificate | Thiranex', 'Free online cyber security internship for students and freshers: learn fundamentals through project work and earn a Thiranex completion certificate.', 'Cyber security internship',
  `<p>Cyber security roles value hands-on understanding of networks, web vulnerabilities and defence basics. A remote internship helps you practise those fundamentals.</p><h2>What to focus on</h2><ul><li>Networking and operating system basics</li><li>Common web vulnerabilities and how to prevent them</li><li>Documenting findings in a clear report</li></ul><p>Practise only on systems you own or are explicitly authorised to test.</p>${related([['Internship for CSE students', 'internship-for-cse-students.html'], ...trio])}`);
M('data-analyst-internship-free.html', 'Free Data Analyst Internship with Certificate', 'Free Data Analyst Internship Online with Certificate | Thiranex', 'Free online data analytics internship: work with real datasets, build a portfolio project and earn a Thiranex completion certificate.', 'Data analyst internship',
  `<p>A data analyst portfolio needs a clean question, a dataset, a method and a clear conclusion. A data analytics internship helps you produce one.</p><h2>Skills you practise</h2><ul><li>Cleaning and preparing data</li><li>Exploratory analysis and visualisation</li><li>Presenting findings clearly</li></ul>${related([['Python internship', 'python-internship.html'], ['AI & ML internship', 'ai-ml-internship.html'], ...trio])}`);

M('about-thiranex.html', 'About THIRANEX EduTech LLP', 'About Thiranex EduTech LLP: Free Online Internships in India', 'About THIRANEX EduTech LLP: who we are, what we offer, our official websites thiranex.in and thiranex.org, and our AICTE portal status.', 'About Thiranex',
  `<p>THIRANEX EduTech LLP is an education-technology and skill-development company that offers free online internships with a completion certificate to students across India.</p><h2>Our official websites</h2><ul><li><a href="https://www.thiranex.in/" target="_blank" rel="noopener noreferrer">thiranex.in</a>: student registration, student login and the internship programme.</li><li><a href="index.html">thiranex.org</a>: guides, domain pages and state-wise information about our internships.</li></ul><h2>What we offer</h2><p>Free, project-based internships in ${DOMS}.</p><h2>AICTE portal status</h2><p>We are registered as an employer on the AICTE National Internship Portal. Our independent programmes and certificates are not AICTE-approved. Read <a href="aicte-internship.html">the AICTE guide</a> and <a href="is-thiranex-internship-real-or-fake.html">how to verify us</a>.</p><h2>Contact</h2><p><a href="mailto:info@thiranex.in">info@thiranex.in</a></p>${related(trio)}`);

// guides hub
P({ file: 'guides.html', title: 'Internship Guides for Students in India | Thiranex', desc: 'Guides to free internships, the AICTE internship portal, online vs offline internships and building your resume.', h1: 'Internship Guides for Students', crumbs: [['Home', 'index.html'], ['Guides']],
  body: `<p>Practical, plain-language guides to help students find and make the most of internships.</p>${related([...articles.map(a => [a.h1, a.file]), ['AICTE internship overview', 'aicte-internship.html'], ['Online internship for students', 'online-internship-for-students.html'], ['Free internship with certificate', 'free-internship-with-certificate.html'], ['Internship for CSE students', 'internship-for-cse-students.html'], ['Python internship', 'python-internship.html'], ['AI & ML internship', 'ai-ml-internship.html'], ['Full stack internship', 'full-stack-development-internship.html'], ...more.map(m => [m.h1, m.file])])}` });
P({ file: 'contact.html', title: 'Contact Thiranex EduTech LLP', desc: 'Contact THIRANEX EduTech LLP for internship, registration and student support queries.', h1: 'Contact Thiranex EduTech LLP', crumbs: [['Home', 'index.html'], ['Contact']],
  body: `<p>For questions about internships, registration or certificates, email <a href="mailto:info@thiranex.in">info@thiranex.in</a>. You can also use the student login and registration pages at <a href="https://www.thiranex.in/" target="_blank" rel="noopener noreferrer">thiranex.in</a>.</p><p>THIRANEX EduTech LLP is a technology skill-development and internship platform serving students across India.</p>` });

pages.forEach(p => wr(p.file, shell(p)));

// ---------- location pages ----------
const cityFiles = Object.keys(cityNames).map(c => `internships-in-${c}.html`);
const stateFiles = states.map(s => `internships-in-${s[0]}.html`);
const indexable = new Set([...stateFiles, ...cityFiles]);
let enriched = 0, noindexed = 0;
for (const f of fs.readdirSync(R)) {
  if (!/^internships-in-.*\.html$/.test(f)) continue;
  let c = rd(f);
  if (!indexable.has(f)) {
    c = c.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />');
    wr(f, c); noindexed++; continue;
  }
  if (c.includes('data-seo="1"')) continue;
  const slug = f.slice(15, -5), isCity = !!cityNames[slug];
  const name = isCity ? cityNames[slug] : states.find(s => s[0] === slug)[1];
  const ctx = isCity ? cityCtx[slug] : stateCtx[slug];
  const parent = isCity ? cityState[slug] : null, pName = parent ? states.find(s => s[0] === parent)[1] : null;
  const title = `Free Internship in ${name} with Certificate | Online | Thiranex`;
  const desc = `Free online internships for students in ${name}: ${isCity ? 'work from home' : 'remote, project-based'} programmes in web, Python, AI/ML, data and more, with a Thiranex completion certificate.`;
  const url = `${SITE}/${f}`;
  const crumbs = [['Home', 'index.html'], ...(pName ? [[pName, `internships-in-${parent}.html`]] : []), [name]];
  const bc = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x[0], item: x[1] ? SITE + '/' + x[1] : url })) };
  const head = `<meta property="og:type" content="website" /><meta property="og:url" content="${url}" /><meta property="og:site_name" content="THIRANEX EduTech LLP" /><meta property="og:title" content="${esc(title)}" /><meta property="og:description" content="${esc(desc)}" /><meta property="og:image" content="${SITE}/hero-image.webp" /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content="${esc(title)}" /><meta name="twitter:description" content="${esc(desc)}" /><meta name="twitter:image" content="${SITE}/hero-image.webp" /><script type="application/ld+json">${JSON.stringify(bc)}</script>`;
  c = c.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`).replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(desc)}" />`).replace('</head>', head + '\n</head>');
  c = c.replace('<main>', `<main data-seo="1">\n<div class="container"><nav class="breadcrumb" aria-label="Breadcrumb">${crumbs.map((x, i) => i < crumbs.length - 1 ? `<a href="${x[1]}">${esc(x[0])}</a>` : `<span aria-current="page">${esc(x[0])}</span>`).join(' &rsaquo; ')}</nav></div>`);
  const nearby = isCity ? '' : `<h2>Cities and districts in ${esc(name)}</h2><p>Students from any part of ${esc(name)} can join online; the programme does not depend on your city.</p>`;
  const sec = `<section class="section"><div class="container prose"><h2>Free internship for students in ${esc(name)}</h2><p>${esc(ctx)}</p><p>Thiranex runs independent, free online internships, so you can take part from ${esc(name)} without relocating. Choose from ${DOMS}. Read our <a href="aicte-internship.html">AICTE internship guide</a> to understand how portal listings differ from Thiranex programmes, or see all <a href="online-internship-for-students.html">online internships for students</a>.</p>${nearby}${faq([[`Is the internship in ${name} really free?`, 'There is no application or registration fee. Thiranex charges a completely optional administrative fee of ₹100, which is not required to apply or take part.'], [`Do I need to travel in ${name}?`, 'No. The internship is online and you work from home.'], ['Is the certificate AICTE approved?', 'No. Thiranex is a registered employer on the AICTE National Internship Portal. Its own certificate is issued by Thiranex and is not an AICTE certificate.']])}${isCity ? related([[`Free internship in ${pName}`, `internships-in-${parent}.html`], ['AICTE internship guide', 'aicte-internship.html']]) : ''}</div></section>`;
  c = c.replace('<section class="section section-light">', sec + '\n<section class="section section-light">');
  wr(f, c); enriched++;
}
// keyword pages -> noindex
let kw = 0;
for (const f of fs.readdirSync(R)) if (/^(keywords\.html|free-internship-(in|districts)-.*\.html|free-[a-z-]+-internship\.html)$/.test(f)) {
  let c = rd(f); c = c.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />'); wr(f, c); kw++;
}

// ---------- homepage ----------
let h = rd('index.html');
if (!h.includes('data-seo-links')) {
  h = h.replace(/<title>[^<]*<\/title>/, '<title>Free Online Internship with Certificate for Students | Thiranex</title>')
    .replace(/<meta name="title" content="[^"]*" \/>/, '<meta name="title" content="Free Online Internship with Certificate for Students | Thiranex" />')
    .replace(/<meta property="og:title" content="[^"]*" \/>/, '<meta property="og:title" content="Free Online Internship with Certificate for Students | Thiranex" />')
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, '<meta name="twitter:title" content="Free Online Internship with Certificate for Students | Thiranex" />');
  const desc = 'Free online internships with certificate for engineering, diploma and college students in India. Registered employer on the AICTE National Internship Portal; Thiranex programmes are independent of AICTE.';
  h = h.replace(/(<meta name="description"\s+content=")[^"]*(")/, `$1${desc}$2`).replace(/(<meta property="og:description"\s+content=")[^"]*(")/, `$1${desc}$2`).replace(/(<meta name="twitter:description"\s+content=")[^"]*(")/, `$1${desc}$2`);
  const links = `<section class="section" data-seo-links><div class="container prose"><h2>Internship guides and popular searches</h2>${related([['AICTE internship portal guide', 'aicte-internship.html'], ['Online internship for students', 'online-internship-for-students.html'], ['Free internship with certificate', 'free-internship-with-certificate.html'], ['Internship for CSE students', 'internship-for-cse-students.html'], ['Python internship', 'python-internship.html'], ['AI & ML internship', 'ai-ml-internship.html'], ['Full stack development internship', 'full-stack-development-internship.html'], ['Free internship in Chennai', 'internships-in-chennai.html'], ['Free internship in Bengaluru', 'internships-in-bengaluru.html'], ['Free internship in Hyderabad', 'internships-in-hyderabad.html'], ['All internship guides', 'guides.html']])}</div></section>\n`;
  h = h.replace('<section class="final-cta"', links + '<section class="final-cta"');
  h = h.replace(/<li><a href="keywords\.html">[^<]*<\/a><\/li>/, '<li><a href="guides.html">Internship Guides</a></li>\n<li><a href="contact.html">Contact</a></li>');
  wr('index.html', h);
}

// css
let css = rd('style.css');
if (!css.includes('.breadcrumb')) {
  css += `\n/* SEO pages */\n.breadcrumb{font-size:.9rem;padding:1rem 0 0;color:var(--text-muted)}.breadcrumb a{color:var(--royal-hover)}\n.prose{max-width:820px}.prose h2{margin-top:2rem}.prose h3{margin-top:1.25rem}.prose p,.prose li{line-height:1.75}\n.seo-table{width:100%;border-collapse:collapse;margin:1rem 0}.seo-table th,.seo-table td{border:1px solid var(--border-subtle);padding:.65rem .8rem;text-align:left;vertical-align:top}.seo-table th{background:var(--bg-light)}\n.link-list{columns:2;column-gap:2rem;padding-left:1.1rem}.seo-nav{display:flex;gap:1.25rem;list-style:none;margin:0;padding:0}\n@media(max-width:700px){.link-list{columns:1}.seo-nav{display:none}}\n`;
  wr('style.css', css);
}

// ---- homepage: brand variants + trust links (from real GSC queries) ----
{
  let h2 = rd('index.html');
  if (!h2.includes('data-seo-brand')) {
    const variants = ['Thrinex', 'Thrinax', 'Thiranx', 'Tiranex', 'Thirnex', 'Thirenex', 'Thiranax', 'Thirnax', 'Thiranix', 'Thianex', 'Theranex'];
    h2 = h2.replace('"alternateName": "Thiranex",', `"alternateName": ["Thiranex", "THIRANEX EduTech", "Thiranex Internship"],\n    "sameAs": ["https://www.thiranex.in/"],`);
    h2 = h2.replace('<meta name="keywords"\n    content="', '<meta name="keywords"\n    content="thiranex internship, thiranex edutech llp, thiranex login, virtual internship with certificate free, free internship certificate online, ');
    h2 = h2.replace(/(<li><a href="guides\.html">Internship Guides<\/a><\/li>)/, `$1\n<li><a href="is-thiranex-internship-real-or-fake.html">Is Thiranex Real? Verify</a></li>`);
    h2 = h2.replace('<section class="final-cta"', `<section class="section" data-seo-brand><div class="container prose"><h2>About THIRANEX EduTech LLP</h2><p>THIRANEX EduTech LLP (also searched as ${variants.join(', ')}) offers free online internships with a completion certificate. Wondering whether it is genuine? Read <a href="is-thiranex-internship-real-or-fake.html">Is Thiranex internship real or fake?</a> for the facts and a checklist to verify any internship provider. See also <a href="virtual-internship-with-certificate-free.html">virtual internships</a>, <a href="free-internship-certificate-online.html">how the free certificate works</a>, <a href="internship-for-bca-students.html">BCA internships</a>, <a href="cyber-security-internship-free.html">cyber security</a> and <a href="data-analyst-internship-free.html">data analyst</a> internships.</p></div></section>\n<section class="final-cta"`);
    wr('index.html', h2);
  }
}
// 404
wr('404.html', shell({ file: '404.html', title: 'Page not found | Thiranex', desc: 'This page could not be found.', h1: 'Page not found', crumbs: [['Home', 'index.html'], ['404']], body: '<p>The page you requested is not available. Try the <a href="index.html">home page</a> or our <a href="guides.html">internship guides</a>.</p>' }).replace('content="index, follow, max-image-preview:large, max-snippet:-1"', 'content="noindex"'));

// ---------- sitemap + robots ----------
const urls = [['', 1.0], ...pages.map(p => [p.file, p.file === 'aicte-internship.html' ? 0.9 : p.type === 'Article' ? 0.7 : 0.8]), ...stateFiles.map(f => [f, 0.8]), ...cityFiles.map(f => [f, 0.7])];
wr('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` + urls.map(([u, p]) => `  <url>\n    <loc>${SITE}/${u}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${p >= 0.8 ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${p.toFixed(1)}</priority>\n  </url>`).join('\n') + '\n</urlset>\n');
wr('robots.txt', `# robots.txt for THIRANEX EduTech LLP\nUser-agent: *\nAllow: /\nDisallow: /cgi-bin/\n\nSitemap: ${SITE}/sitemap.xml\n`);
const key = fs.readdirSync(R).find(f => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, 32);
fs.writeFileSync(path.join(__dirname, 'indexnow_payload.json'), JSON.stringify({ host: 'thiranex.org', key, keyLocation: `${SITE}/${key}.txt`, urlList: urls.map(([u]) => `${SITE}/${u}`) }));
console.log({ newPages: pages.length, enriched, noindexedDistricts: noindexed, noindexedKeywordPages: kw, sitemapUrls: urls.length });






