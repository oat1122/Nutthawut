// Generates llms.txt and llms-full.txt (llmstxt.org format) for AI search engines, AIO and GEO citation.
import { blogPosts, categoryById } from '../../blog/index.js';
import { bloodLinks, bloodWords, speeds } from '../../content/pages/blood.js';
import { freelanceFaqs, freelanceServices, workSteps } from '../../content/pages/freelance.js';
import { jobs, profile } from '../../content/profile.js';
import { projects } from '../../content/projects/index.js';
import { site } from '../../content/site.js';
import { mainTools } from '../../content/tools.js';
import { websites } from '../../content/websites.js';
import { plain } from '../text.js';

export function renderLlmsTxt() {
  const lines = [
    `# ${profile.name} (${profile.thaiName})`,
    '',
    `> Full-Stack Developer & Team Lead in Bangkok, Thailand (~${profile.yearsOfExperience} years experience). Built TNP-FormHelpers ERP (10 modules, ~40 daily users), TNP Stock (append-only warehouse ledger with 3D map), CRM, AI/RAG tools, SEO Report (migrating to Rust), and bruno-blood (native GPU API client in Blood). Available for full-time roles and freelance tech work (สารพัดรับจ้างสาย Tech) across ERP/CRM/inventory, fast websites, AI chatbots/RAG, Technical SEO/AIO/GEO, Docker VPS setup, and API/performance engineering.`,
    '',
    '## Contact & Identity',
    `- Name: ${profile.name} (${profile.thaiName})`,
    `- Email: ${profile.email}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- GitHub: ${profile.github}`,
    `- Location: Bangkok, Thailand (on-site / remote)`,
    '',
    '## Core Pages (English & Thai)',
    `- Home: [EN](${site.url}en/) | [TH](${site.url}) — ${plain(site.description.en)}`,
    `- Freelance Services (สารพัดรับจ้างสาย Tech): [EN](${site.url}en/freelance/) | [TH](${site.url}freelance/) — Scoped quoting, interactive brief builder, process and FAQs.`,
    `- Work (${projects.length} Projects): [EN](${site.url}en/work/) | [TH](${site.url}work/) — Filterable showcase across ERP, CRM, AI, SEO, web and infrastructure.`,
    `- Blood (bukuserver-blood): [EN](${site.url}en/blood/) | [TH](${site.url}blood/) — ${plain(bloodWords.description.en)}`,
    `- Blog (${blogPosts.length} ${blogPosts.length === 1 ? 'post' : 'posts'}): [EN](${site.url}en/blog/) ([.md](${site.url}en/blog.md)) | [TH](${site.url}blog/) ([.md](${site.url}blog.md)) — Bilingual tech news and engineering notes authored in HTML, CSS, and JavaScript.`,
    `- Tools & Tech Stack: [EN](${site.url}en/tools/) | [TH](${site.url}tools/) — Core technologies mapped to real projects.`,
    `- About & Experience: [EN](${site.url}en/about/) | [TH](${site.url}about/) — Work history, education and workflow.`,
    `- Contact: [EN](${site.url}en/contact/) | [TH](${site.url}contact/) — Direct contact and pre-filled message composer.`,
    '',
    '## Freelance Services (สารพัดรับจ้างสาย Tech)',
    ...freelanceServices.map(
      (service) => `- **${plain(service.title.en)}** (${plain(service.title.th)}): ${plain(service.summary.en)}`,
    ),
    '',
    '## Verified Engineering Highlights',
    '- **TNP Stock**: Append-only warehouse & inventory ledger with role-based cost redaction, barcode workflows, and an interactive 3D warehouse map (`Three.js`).',
    '- **bruno-blood**: Native macOS API client rewritten from Bruno 4.4.0 in Blood (GPU UI, zero Electron): 126–143 ms startup (~11x faster), 58–60 MB idle RAM (~6x lighter), and 1.4 s for 1,000 requests (~50x faster).',
    '- **Rust Back-Office & OAuth 2.0 SSO**: Shared OAuth 2.0 SSO (`Go` + `Next.js 16`) across 5 internal systems, an internal back-office rebuilt on Laravel for Rust (224 commits), and a bilingual e-commerce monorepo (`Astro` + `React` + `Rust`/`Axum`/`SeaORM`, 133 commits).',
    '- **astro-gg (Open-Source Starter)**: Public Astro 7 starter with Preact islands, Tailwind v4, JSON-LD, Lighthouse CI, and Playwright e2e tests.',
    '- **Organization Scale (`thanaplus-dev`)**: 54 core project repositories plus 57 auto-generated satellite sites managed with GitHub Actions off-server Docker builds, Caddy HTTPS, and health-checked rollbacks.',
    '',
    `## Case Studies (${projects.length} Systems)`,
    ...projects.map(
      (project) =>
        `- ${project.name}: [EN](${site.url}en/work/${project.id}/) | [TH](${site.url}work/${project.id}/) — ${plain(project.tag.en)}`,
    ),
    '',
    `## Blog (${blogPosts.length} ${blogPosts.length === 1 ? 'Post' : 'Posts'})`,
    ...blogPosts.map(
      (post) =>
        `- ${plain(post.title.en)}: [EN](${site.url}en/blog/${post.slug}/) ([.md](${site.url}en/blog/${post.slug}.md)) | [TH](${site.url}blog/${post.slug}/) ([.md](${site.url}blog/${post.slug}.md)) — ${plain(post.summary.en)}`,
    ),
    '',
    '## Extended Context',
    `- [Full Markdown Reference](${site.url}llms-full.txt): Detailed bilingual services, FAQs, work history, benchmark results and all ${projects.length} case studies.`,
    '',
  ];
  return lines.join('\n');
}

export function renderLlmsFullTxt() {
  const sections = [
    `# ${profile.name} (${profile.thaiName}) — Full Portfolio & Freelance Reference`,
    '',
    `English Canonical URL: ${site.url}en/`,
    `Thai Canonical URL: ${site.url}`,
    `Email: ${profile.email}`,
    `LinkedIn: ${profile.linkedin}`,
    `GitHub: ${profile.github}`,
    `Experience: ~${profile.yearsOfExperience} years (Full-Stack Developer & Team Lead, Bangkok, Thailand)`,
    '',
    '## Freelance Services (สารพัดรับจ้างสาย Tech)',
    `EN: ${site.url}en/freelance/ | TH: ${site.url}freelance/`,
    'Pricing model: Quote-based by actual project scope (ประเมินราคาและแบ่งงวดตามขอบเขตงานจริง ไม่มีเรตราคาตายตัว). Clients keep 100% ownership of Git repositories, databases, domains and server accounts. Individual contractor billing (quotation, invoice, receipt for Thai withholding tax; non-VAT registered).',
    '',
    ...freelanceServices.flatMap((service) => [
      `### ${plain(service.title.en)} / ${plain(service.title.th)}`,
      `- Summary (EN): ${plain(service.summary.en)}`,
      `- Summary (TH): ${plain(service.summary.th)}`,
      `- Stack: ${service.tools.join(', ')}`,
      `- Deliverables: ${service.deliverables.map((d) => plain(d.en)).join('; ')}`,
      `- Related case studies (EN): ${service.projects.map((id) => `${site.url}en/work/${id}/`).join(', ')}`,
      `- Related case studies (TH): ${service.projects.map((id) => `${site.url}work/${id}/`).join(', ')}`,
      '',
    ]),
    '### Workflow',
    ...workSteps.map(
      (step, index) => `${index + 1}. **${plain(step.title.en)} (${plain(step.title.th)})**: ${plain(step.text.en)}`,
    ),
    '',
    '### Frequently Asked Questions (FAQ)',
    ...freelanceFaqs.flatMap((item) => [
      `- **Q:** ${plain(item.question.en)} / ${plain(item.question.th)}`,
      `  **A (EN):** ${plain(item.answer.en)}`,
      `  **A (TH):** ${plain(item.answer.th)}`,
    ]),
    '',
    '## Experience & Education',
    ...jobs.flatMap((job) => [
      `### ${job.title} (${job.years.en})`,
      job.place ? `Place: ${job.place.en}` : '',
      plain(job.text.en),
      ...(job.details ?? []).map((detail) => `- ${plain(detail.en)}`),
      '',
    ]),
    '## Core Stack',
    ...mainTools.map((tool) => `- **${tool.name.en}**: ${plain(tool.text.en)}`),
    '',
    '## Verified Engineering Highlights',
    '- **TNP Stock**: Append-only warehouse & inventory ledger with role-based cost redaction, barcode workflows, and an interactive 3D warehouse map (`Three.js`).',
    '- **bruno-blood**: Native macOS API client rewritten from Bruno 4.4.0 in Blood (GPU UI, zero Electron): 126–143 ms startup (~11x faster), 58–60 MB idle RAM (~6x lighter), and 1.4 s for 1,000 requests (~50x faster).',
    '- **Rust Back-Office & OAuth 2.0 SSO**: Shared OAuth 2.0 SSO (`Go` + `Next.js 16`) across 5 internal systems, an internal back-office rebuilt on Laravel for Rust (224 commits), and a bilingual e-commerce monorepo (`Astro` + `React` + `Rust`/`Axum`/`SeaORM`, 133 commits).',
    '- **astro-gg (Open-Source Starter)**: Public Astro 7 starter with Preact islands, Tailwind v4, JSON-LD, Lighthouse CI, and Playwright e2e tests.',
    '- **Organization Scale (`thanaplus-dev`)**: 54 core project repositories plus 57 auto-generated satellite sites managed with GitHub Actions off-server Docker builds, Caddy HTTPS, and health-checked rollbacks.',
    '',
    `## Case Studies (${projects.length} Systems)`,
    ...projects.flatMap((project) => [
      `### ${project.name} — EN: ${site.url}en/work/${project.id}/ | TH: ${site.url}work/${project.id}/`,
      `- Status: ${project.statusLabel.en}`,
      `- Summary (EN): ${plain(project.tag.en)}`,
      `- Summary (TH): ${plain(project.tag.th)}`,
      `- Problem: ${plain(project.problem.en)}`,
      `- Built: ${plain(project.built.en)}`,
      `- Stack: ${project.stack.join(', ')}`,
      project.facts.length
        ? `- Metrics: ${project.facts.map((fact) => `${fact.value} ${plain(fact.text.en)}`).join(' | ')}`
        : '',
      '',
    ]),
    '## Blood Server Benchmark (bukuserver-blood)',
    `Repository: ${bloodLinks.repository}`,
    ...speeds.map(
      (row) => `- ${row.name.en}: ${row.times}x faster (Blood ${row.blood} req/s vs Python ${row.python} req/s)`,
    ),
    '',
    `## Blog Articles (${blogPosts.length})`,
    ...blogPosts.flatMap((post) => [
      `### ${plain(post.title.en)} / ${plain(post.title.th)} — EN: ${site.url}en/blog/${post.slug}/ (MD: ${site.url}en/blog/${post.slug}.md) | TH: ${site.url}blog/${post.slug}/ (MD: ${site.url}blog/${post.slug}.md)`,
      `- Date: ${post.date}`,
      `- Category: ${categoryById(post.category).name.en} / ${categoryById(post.category).name.th}`,
      `- Tags: ${post.tags.join(', ')}`,
      `- Summary (EN): ${plain(post.summary.en)}`,
      `- Summary (TH): ${plain(post.summary.th)}`,
      '',
    ]),
    '## Live Public Websites',
    ...websites.map((item) => `- https://${item.host} (${item.madeWith}): ${item.purpose.en}`),
    '',
  ];
  return sections.filter((line, index, arr) => line !== '' || arr[index - 1] !== '').join('\n');
}
