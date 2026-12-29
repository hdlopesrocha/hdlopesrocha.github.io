#!/usr/bin/env node
// Builds public/feed.xml (English), public/feed.pt.xml (European Portuguese,
// pre-AO90 orthography) and public/feed.fr.xml (French): one complete RSS item
// per project and update window, never one item per commit. Scheduled at 11:00
// Europe/Lisbon by deploy.yml.

import { execFile } from 'node:child_process'
import { readFile, stat, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { GITHUB_USER, projects } from '../src/data/projects.js'

const execFileAsync = promisify(execFile)

const SITE_URL = 'https://hdlopesrocha.github.io/'
const API = 'https://api.github.com'
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''
const RETENTION_DAYS = 30
const MAX_ITEMS = 200
const DEFAULT_WINDOW_MS = 24 * 60 * 60 * 1000
const MAX_WINDOW_MS = 7 * DEFAULT_WINDOW_MS
const TRANSLATIONS_PATH = fileURLToPath(new URL('./feed-translations.json', import.meta.url))
const translations = JSON.parse(await readFile(TRANSLATIONS_PATH, 'utf8'))
const missingTranslations = new Map()

function translateCommitMessage(message, lang) {
  if (lang === 'en') return message
  const translated = translations[message]?.[lang]
  if (typeof translated === 'string' && translated.trim()) return translated
  const key = `${lang}:${message}`
  if (!missingTranslations.has(key)) {
    missingTranslations.set(key, { lang, message })
    console.warn(`[feed] Missing ${lang} translation for commit message: ${message.replace(/\s+/g, ' ').slice(0, 180)}`)
  }
  return message
}

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'hdlopesrocha-portfolio-rss',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {})
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function unescapeXml(value) {
  return String(value)
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'")
    .replaceAll('&#39;', "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replaceAll('&amp;', '&')
}

const FEEDS = [
  {
    lang: 'en',
    fileName: 'feed.xml',
    title: 'Henrique Lopes Rocha — Project activity',
    description: 'Daily per-project summaries of repository activity by Henrique Lopes Rocha.',
    language: 'en',
    text: {
      commitWord: (count) => (count === 1 ? 'commit' : 'commits'),
      noMessage: 'Commit without message',
      header: ({ count, word, repoFull, since, until, authors }) =>
        `<p><strong>${count} ${word}</strong> in <a href="https://github.com/${escapeHtml(repoFull)}">${escapeHtml(repoFull)}</a> between ${escapeHtml(since)} and ${escapeHtml(until)}, by ${escapeHtml(authors)}.</p>`,
      by: 'by',
      more: (names, extra) => `${names} and ${extra} more`,
      itemTitle: (repo, count, word) => `${repo}: ${count} ${word}`
    }
  },
  {
    lang: 'pt',
    fileName: 'feed.pt.xml',
    title: 'Henrique Lopes Rocha — Actividade dos projectos',
    description: 'Resumos diários por projecto da actividade nos repositórios de Henrique Lopes Rocha.',
    language: 'pt-PT',
    text: {
      commitWord: (count) => (count === 1 ? 'commit' : 'commits'),
      noMessage: 'Commit sem mensagem',
      header: ({ count, word, repoFull, since, until, authors }) =>
        `<p><strong>${count} ${word}</strong> em <a href="https://github.com/${escapeHtml(repoFull)}">${escapeHtml(repoFull)}</a> entre ${escapeHtml(since)} e ${escapeHtml(until)}, por ${escapeHtml(authors)}.</p>`,
      by: 'por',
      more: (names, extra) => `${names} e mais ${extra}`,
      itemTitle: (repo, count, word) => `${repo}: ${count} ${word}`
    }
  },
  {
    lang: 'fr',
    fileName: 'feed.fr.xml',
    title: 'Henrique Lopes Rocha — Activité des projets',
    description: 'Résumés quotidiens par projet de l’activité des dépôts de Henrique Lopes Rocha.',
    language: 'fr',
    text: {
      commitWord: (count) => (count === 1 ? 'commit' : 'commits'),
      noMessage: 'Commit sans message',
      header: ({ count, word, repoFull, since, until, authors }) =>
        `<p><strong>${count} ${word}</strong> dans <a href="https://github.com/${escapeHtml(repoFull)}">${escapeHtml(repoFull)}</a> entre ${escapeHtml(since)} et ${escapeHtml(until)}, par ${escapeHtml(authors)}.</p>`,
      by: 'par',
      more: (names, extra) => `${names} et ${extra} de plus`,
      itemTitle: (repo, count, word) => `${repo}: ${count} ${word}`
    }
  }
].map((feed) => ({
  ...feed,
  url: `${SITE_URL}${feed.fileName}`,
  path: fileURLToPath(new URL(`../public/${feed.fileName}`, import.meta.url))
}))

function uniqueProjects() {
  const seen = new Set()
  const list = []
  for (const project of projects) {
    if (!project.repo || seen.has(project.repo)) continue
    seen.add(project.repo)
    list.push(project)
  }
  return list
}

function parseExistingFeed(xml) {
  const items = []
  const lastBuildMatch = xml.match(/<lastBuildDate>([^<]+)<\/lastBuildDate>/)
  const lastBuildDate = lastBuildMatch ? new Date(lastBuildMatch[1]) : null

  const itemRe = /<item>\s*([\s\S]*?)<\/item>/g
  let match
  while ((match = itemRe.exec(xml))) {
    const inner = match[1]
    const field = (name) => {
      const raw = inner.match(new RegExp(`<${name}>([\\s\\S]*?)<\\/${name}>`))?.[1]?.trim() || ''
      return unescapeXml(raw)
    }
    const guidTag = inner.match(/<guid([^>]*)>([\s\S]*?)<\/guid>/)
    const pubDate = field('pubDate')
    const date = new Date(pubDate)
    if (Number.isNaN(date.getTime())) continue
    items.push({
      date,
      title: field('title'),
      link: field('link'),
      guidAttr: guidTag?.[1] || ' isPermaLink="false"',
      guid: unescapeXml(guidTag?.[2]?.trim() || ''),
      pubDate,
      description: field('description')
    })
  }
  return {
    lastBuildDate: lastBuildDate && !Number.isNaN(lastBuildDate.getTime()) ? lastBuildDate : null,
    items
  }
}

function renderItem(item) {
  return [
    '    <item>',
    `      <title>${escapeXml(item.title)}</title>`,
    `      <link>${escapeXml(item.link)}</link>`,
    `      <guid${item.guidAttr}>${escapeXml(item.guid)}</guid>`,
    `      <pubDate>${escapeXml(item.pubDate)}</pubDate>`,
    `      <description>${escapeXml(item.description)}</description>`,
    '    </item>'
  ].join('\n')
}

function renderFeed(feed, lastBuildDate, items) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(feed.title)}</title>`,
    `    <link>${escapeXml(SITE_URL)}</link>`,
    `    <atom:link href="${escapeXml(feed.url)}" rel="self" type="application/rss+xml" />`,
    `    <description>${escapeXml(feed.description)}</description>`,
    `    <language>${escapeXml(feed.language)}</language>`,
    `    <lastBuildDate>${escapeXml(lastBuildDate.toUTCString())}</lastBuildDate>`,
    '    <ttl>1440</ttl>',
    ...items.map(renderItem),
    '  </channel>',
    '</rss>',
    ''
  ].join('\n')
}

async function sleep(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms))
}

async function githubFetch(url) {
  let lastError
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, { headers })
    if (res.ok) return res
    const text = await res.text().catch(() => '')
    lastError = new Error(`GitHub API ${res.status} for ${url}: ${text.slice(0, 260)}`)
    if (res.status === 404) throw lastError
    if (res.status === 401) throw lastError
    if (res.status === 403 || res.status === 429) {
      const remaining = res.headers.get('x-ratelimit-remaining')
      if (remaining === '0' || /rate limit/i.test(text)) throw lastError
    }
    if (![403, 429, 500, 502, 503, 504].includes(res.status)) throw lastError
    const retryAfter = Number(res.headers.get('retry-after'))
    if (attempt < 2) {
      await sleep((Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : 2 ** attempt) * 1000)
    }
  }
  throw lastError
}

async function fetchLocalCommits(repo, since, until) {
  const dir = join(homedir(), repo)
  try {
    await stat(join(dir, '.git'))
  } catch {
    return null
  }
  try {
    const { stdout } = await execFileAsync(
      'git',
      [
        '-C',
        dir,
        'log',
        `--since=${since.toISOString()}`,
        `--until=${until.toISOString()}`,
        '--format=%x1e%H%x1f%an%x1f%B'
      ],
      { maxBuffer: 16 * 1024 * 1024 }
    )
    return stdout
      .split('\x1e')
      .map((record) => record.trim())
      .filter(Boolean)
      .map((record) => {
        const [sha, author, ...messageParts] = record.split('\x1f')
        const message = messageParts.join('\x1f').trim()
        return {
          sha,
          html_url: `https://github.com/${GITHUB_USER}/${repo}/commit/${sha}`,
          author: { login: null },
          commit: { message, author: { name: author || 'unknown' } }
        }
      })
  } catch {
    return null
  }
}

async function fetchAtomCommits(repo, since, until) {
  const res = await fetch(`https://github.com/${GITHUB_USER}/${encodeURIComponent(repo)}/commits.atom`, {
    headers: { 'User-Agent': headers['User-Agent'] }
  })
  if (!res.ok) return null
  const xml = await res.text()
  const commits = []
  const entryRe = /<entry>([\s\S]*?)<\/entry>/g
  let match
  while ((match = entryRe.exec(xml))) {
    const entry = match[1]
    const sha = entry.match(/Grit::Commit\/([0-9a-f]+)/)?.[1]
    const dateText = entry.match(/<updated>([^<]+)<\/updated>/)?.[1]
    const date = new Date(dateText || '')
    if (!sha || Number.isNaN(date.getTime()) || date < since || date > until) continue
    const link = entry.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/)?.[1] ||
      entry.match(/<link[^>]*href="([^"]+)"[^>]*rel="alternate"/)?.[1] ||
      `https://github.com/${GITHUB_USER}/${repo}/commit/${sha}`
    const author = unescapeXml(entry.match(/<author>[\s\S]*?<name>([\s\S]*?)<\/name>/)?.[1]?.trim() || 'unknown')
    const contentHtml = unescapeXml(entry.match(/<content[^>]*>([\s\S]*?)<\/content>/)?.[1] || '')
    const contentText = unescapeXml(contentHtml.replace(/<[^>]+>/g, '')).trim()
    const titleText = unescapeXml(entry.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.replace(/\s+/g, ' ').trim() || '')
    const subject = (contentText || titleText).split('\n')[0].trim()
    commits.push({
      sha,
      html_url: unescapeXml(link),
      author: { login: null },
      commit: { message: subject, author: { name: author } }
    })
  }
  return commits
}

async function fetchCommits(repo, since, until) {
  try {
    const commits = []
    for (let page = 1; page <= 5; page++) {
      const params = new URLSearchParams({
        since: since.toISOString(),
        until: until.toISOString(),
        per_page: '100',
        page: String(page)
      })
      const res = await githubFetch(`${API}/repos/${GITHUB_USER}/${encodeURIComponent(repo)}/commits?${params}`)
      const batch = await res.json()
      if (!Array.isArray(batch) || batch.length === 0) break
      commits.push(...batch)
      if (batch.length < 100) break
    }
    return commits
  } catch (error) {
    const local = await fetchLocalCommits(repo, since, until)
    if (local !== null) {
      console.warn(`[feed] GitHub API unavailable for ${repo}; using local git history.`)
      return local
    }
    try {
      const atom = await fetchAtomCommits(repo, since, until)
      if (atom !== null) {
        console.warn(`[feed] GitHub API unavailable for ${repo}; using commits Atom feed.`)
        return atom
      }
    } catch {
      // Fall through to the original API error.
    }
    throw error
  }
}

async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length)
  let next = 0
  async function run() {
    while (next < items.length) {
      const index = next++
      try {
        results[index] = { status: 'fulfilled', value: await worker(items[index], index) }
      } catch (reason) {
        results[index] = { status: 'rejected', reason }
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run))
  return results
}

function summarize(repoFull, commits, since, until, feed) {
  const t = feed.text
  const normalized = commits.map((entry) => {
    const sourceMessage = String(entry.commit?.message || '').trim()
    const message = sourceMessage ? translateCommitMessage(sourceMessage, feed.lang) : t.noMessage
    const author = entry.author?.login || entry.commit?.author?.name || 'unknown'
    const sha = String(entry.sha || '').slice(0, 7)
    return { message, author, sha, url: entry.html_url || `https://github.com/${repoFull}/commit/${entry.sha}` }
  })

  const authors = [...new Set(normalized.map((c) => c.author))]
  const authorText = authors.length <= 3
    ? authors.join(', ')
    : t.more(authors.slice(0, 3).join(', '), authors.length - 3)
  const word = t.commitWord(normalized.length)

  const description = [
    t.header({
      count: normalized.length,
      word,
      repoFull,
      since: since.toUTCString(),
      until: until.toUTCString(),
      authors: authorText
    }),
    '<ul>',
    ...normalized.map((c) =>
      `<li><a href="${escapeHtml(c.url)}">${escapeHtml(c.sha)}</a> ${escapeHtml(t.by)} ${escapeHtml(c.author)}:<div style="white-space:pre-wrap">${escapeHtml(c.message)}</div></li>`
    ),
    '</ul>'
  ].join('')

  return {
    title: t.itemTitle(repoFull.split('/')[1], normalized.length, word),
    link: `https://github.com/${repoFull}/commits`,
    description
  }
}

async function main() {
  const now = new Date()
  const states = []
  for (const feed of FEEDS) {
    let existingXml = ''
    try {
      existingXml = await readFile(feed.path, 'utf8')
    } catch {
      // First run: no feed yet.
    }
    states.push({ feed, existing: parseExistingFeed(existingXml) })
  }

  const isRecent = (date) =>
    date instanceof Date &&
    !Number.isNaN(date.getTime()) &&
    date < now &&
    now.getTime() - date.getTime() <= MAX_WINDOW_MS
  const localDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Lisbon',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
  const localHour = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Lisbon',
    hour: '2-digit',
    hour12: false
  })
  const updatedToday = (date) =>
    date instanceof Date &&
    localDate.format(date) === localDate.format(now) &&
    Number(localHour.format(date)) >= 11

  if (
    process.env.SKIP_IF_UPDATED_TODAY === '1' &&
    states.every(({ existing }) => updatedToday(existing.lastBuildDate))
  ) {
    console.log('[feed] All feeds already updated today at or after 11:00 Europe/Lisbon; skipping.')
    return
  }

  const validDates = states
    .map(({ existing }) => existing.lastBuildDate)
    .filter(isRecent)
  const since = states.every(({ existing }) => isRecent(existing.lastBuildDate)) &&
    validDates.length === states.length
    ? new Date(Math.min(...validDates.map((date) => date.getTime())))
    : new Date(now.getTime() - DEFAULT_WINDOW_MS)

  const list = uniqueProjects()
  const results = await mapWithConcurrency(list, 4, async (project) => {
    const repoFull = `${GITHUB_USER}/${project.repo}`
    const commits = await fetchCommits(project.repo, since, now)
    if (commits.length === 0) return null
    return { repoFull, commits }
  })

  let ok = 0
  const fetched = []
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      ok++
      if (result.value) fetched.push(result.value)
    } else {
      const project = list[index]
      console.warn(`[feed] Skipping ${project.repo}: ${result.reason?.message || result.reason}`)
    }
  })

  if (ok === 0) {
    throw new Error('Could not query any project repository from the GitHub API')
  }

  const cutoff = now.getTime() - RETENTION_DAYS * DEFAULT_WINDOW_MS
  for (const { feed, existing } of states) {
    const newItems = fetched.map(({ repoFull, commits }) => {
      const summary = summarize(repoFull, commits, since, now, feed)
      return {
        date: now,
        title: summary.title,
        link: summary.link,
        guidAttr: ' isPermaLink="false"',
        guid: `${repoFull}:${feed.lang}:${since.toISOString()}:${now.toISOString()}`,
        pubDate: now.toUTCString(),
        description: summary.description
      }
    })
    const seenGuids = new Set()
    const items = [...newItems, ...existing.items]
      .filter((item) => item.date.getTime() >= cutoff)
      .sort((a, b) => b.date - a.date)
      .filter((item) => {
        if (!item.guid || seenGuids.has(item.guid)) return false
        seenGuids.add(item.guid)
        return true
      })
      .slice(0, MAX_ITEMS)

    const xml = renderFeed(feed, now, items)
    await writeFile(feed.path, xml, 'utf8')
    console.log(`[feed] Updated ${feed.path}: ${newItems.length} new project ${newItems.length === 1 ? 'summary' : 'summaries'}, ${items.length} total items.`)
  }

  if (missingTranslations.size > 0) {
    console.warn(`[feed] ${missingTranslations.size} commit message translation(s) missing; add complete pt/fr translations to ${TRANSLATIONS_PATH}.`)
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
