const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const dateFormat = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })
const numberFormat = new Intl.NumberFormat('en')
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => entities[character])

function monthStamp(year, month) {
  const date = `${year}-${month}`
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(date) ? date : ''
}

function time(date) {
  if (!date) return ''
  return `<time datetime="${date}">${dateFormat.format(new Date(`${date}-01T00:00:00Z`))}</time>`
}

function renderEntry({ server, rank, role, start, end, ongoing, discord_members: members }) {
  const endLabel = ongoing ? 'Present' : time(end)
  const dates = [time(start), endLabel].filter(Boolean).join(' – ')
  const count = Number.isSafeInteger(members) && members >= 0
    ? `<p class="timeline-members">${numberFormat.format(members)} Discord ${members === 1 ? 'member' : 'members'}</p>`
    : ''
  return `<li class="timeline-entry">
    <div class="timeline-dates">${dates}</div>
    <div><h4>${escape(server)}</h4><p>${escape(rank)} <span aria-hidden="true">·</span> ${escape(role)}</p>${count}</div>
  </li>`
}

function renderGroup(title, entries) {
  if (!entries.length) return ''
  return `<div class="timeline-group">
    <h3>${title}</h3>
    <ol class="timeline-list">${entries.map(renderEntry).join('')}</ol>
  </div>`
}

function renderTimeline(experience = []) {
  const entries = experience.map((entry) => ({
    ...entry,
    start: monthStamp(entry.start_year, entry.start_month),
    end: monthStamp(entry.end_year, entry.end_month),
  })).sort((a, b) => b.start.localeCompare(a.start) || b.end.localeCompare(a.end))
  const current = entries.filter((entry) => entry.ongoing)
  const past = entries.filter((entry) => !entry.ongoing)
  return `<section id="timeline" aria-labelledby="timeline-title">
    <div class="timeline-header"><h2 id="timeline-title">Experience timeline</h2></div>
    ${renderGroup('Current positions', current)}
    ${renderGroup('Past experience', past)}
  </section>`
}

export function renderPortfolio(html, portfolio) {
  const replacements = {
    PORTFOLIO_NAME: escape(portfolio.name),
    PORTFOLIO_HEADLINE: escape(portfolio.headline),
    PORTFOLIO_DESCRIPTION: escape(portfolio.description),
    HIRING_MESSAGE: escape(portfolio.hiring_message),
    DISCORD_USERNAME: escape(portfolio.discord_username),
    EXPERIENCE_TIMELINE: renderTimeline(portfolio.experience),
  }
  return html.replace(/<!-- ([A-Z_]+) -->/g, (marker, name) => replacements[name] ?? marker)
}
