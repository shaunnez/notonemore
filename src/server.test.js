// @vitest-environment node
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { createHandler } from '../server.js'

let distDir
const servers = []

beforeAll(async () => {
  distDir = await mkdtemp(join(tmpdir(), 'notonemore-dist-'))
  await mkdir(join(distDir, 'assets'))
  await writeFile(join(distDir, 'index.html'), '<title>home</title>')
  await writeFile(join(distDir, 'assets', 'app.js'), 'console.log(1)')
})

afterAll(async () => {
  for (const server of servers) server.close()
  await rm(distDir, { recursive: true })
})

/** Starts a server with the given edit settings and returns its address. */
async function start(options = {}) {
  const server = createServer(createHandler({ distDir, ...options }))
  servers.push(server)
  await new Promise((done) => server.listen(0, done))
  return `http://localhost:${server.address().port}`
}

const post = (url, body) =>
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

describe('files', () => {
  it('serves the home page for a page path and a file for a file path', async () => {
    const base = await start()
    expect(await (await fetch(`${base}/`)).text()).toBe('<title>home</title>')
    expect(await (await fetch(`${base}/auckland`)).text()).toBe('<title>home</title>')
    const asset = await fetch(`${base}/assets/app.js`)
    expect(asset.headers.get('content-type')).toMatch(/^text\/javascript/)
    expect(asset.headers.get('cache-control')).toMatch(/immutable/)
  })

  it('answers 404 for a file that does not exist, and does not serve files outside dist', async () => {
    const base = await start()
    expect((await fetch(`${base}/assets/none.js`)).status).toBe(404)
    expect((await fetch(`${base}/..%2F..%2Fpackage.json`)).status).toBe(404)
  })
})

describe('edit mode', () => {
  const settings = { editPassword: 'kiwi', githubToken: 'token-1' }
  const changes = [{ before: 'Stronger together', after: 'Stronger as one' }]

  it('is off when the password or the token is not set', async () => {
    const base = await start({ editPassword: 'kiwi' })
    expect((await post(`${base}/api/edit/check`, { password: 'kiwi' })).status).toBe(503)
  })

  it('checks the password', async () => {
    const base = await start(settings)
    expect((await post(`${base}/api/edit/check`, { password: 'wrong' })).status).toBe(403)
    expect((await post(`${base}/api/edit/check`, {})).status).toBe(403)
    expect((await post(`${base}/api/edit/check`, { password: 'kiwi' })).status).toBe(200)
  })

  it('makes one GitHub issue from the changes', async () => {
    const github = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ number: 7 }) })
    const base = await start({ ...settings, fetch: github })

    const response = await post(`${base}/api/edit/changes`, { password: 'kiwi', page: '/', changes })
    expect(await response.json()).toEqual({ ok: true, issue: 7 })

    const [url, request] = github.mock.calls[0]
    expect(url).toBe('https://api.github.com/repos/shaunnez/notonemore/issues')
    expect(request.headers.Authorization).toBe('Bearer token-1')
    const issue = JSON.parse(request.body)
    expect(issue.title).toBe('Text changes from edit mode (1)')
    expect(issue.body).toContain('```text\nStronger together\n```')
    expect(issue.body).toContain('```text\nStronger as one\n```')
  })

  it('makes one GitHub issue from a change that the client describes', async () => {
    const github = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ number: 8 }) })
    const base = await start({ ...settings, fetch: github })

    const response = await post(`${base}/api/edit/request`, { password: 'kiwi', page: '/', text: ' Make the hero photo brighter. ' })
    expect(await response.json()).toEqual({ ok: true, issue: 8 })

    const issue = JSON.parse(github.mock.calls[0][1].body)
    expect(issue.title).toBe('Change request from edit mode')
    expect(issue.body).toContain('```text\nMake the hero photo brighter.\n```')
  })

  it('makes no issue for a request with a wrong password, no text or too much text', async () => {
    const github = vi.fn()
    const base = await start({ ...settings, fetch: github })
    expect((await post(`${base}/api/edit/request`, { password: 'wrong', text: 'Hello' })).status).toBe(403)
    expect((await post(`${base}/api/edit/request`, { password: 'kiwi', text: '  ' })).status).toBe(400)
    expect((await post(`${base}/api/edit/request`, { password: 'kiwi', text: 'a'.repeat(5001) })).status).toBe(400)
    expect(github).not.toHaveBeenCalled()
  })

  it('makes no issue for a wrong password or a list that is not valid', async () => {
    const github = vi.fn()
    const base = await start({ ...settings, fetch: github })
    expect((await post(`${base}/api/edit/changes`, { password: 'wrong', changes })).status).toBe(403)
    expect((await post(`${base}/api/edit/changes`, { password: 'kiwi', changes: [] })).status).toBe(400)
    expect((await post(`${base}/api/edit/changes`, { password: 'kiwi', changes: [{ before: 'a' }] })).status).toBe(400)
    expect(github).not.toHaveBeenCalled()
  })

  describe('photos', () => {
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]).toString('base64')
    const photo = { password: 'kiwi', path: '/images/voices-law.jpg', data: jpeg }

    it('replaces a photo of the site with one commit to main', async () => {
      const github = vi
        .fn()
        .mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({ sha: 'abc123' }) })
        .mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({}) })
      const base = await start({ ...settings, fetch: github })

      expect((await post(`${base}/api/edit/photo`, photo)).status).toBe(200)

      const url = 'https://api.github.com/repos/shaunnez/notonemore/contents/public/images/voices-law.jpg'
      expect(github.mock.calls[0][0]).toBe(`${url}?ref=main`)
      const [putUrl, request] = github.mock.calls[1]
      expect(putUrl).toBe(url)
      expect(request.method).toBe('PUT')
      expect(JSON.parse(request.body)).toEqual({
        message: 'Replace the photo voices-law.jpg from edit mode',
        content: jpeg,
        sha: 'abc123',
        branch: 'main',
      })
    })

    it('refuses a wrong password, a path outside the photos, and a file that is not a JPEG', async () => {
      const github = vi.fn()
      const base = await start({ ...settings, fetch: github })
      const notJpeg = Buffer.from('<svg onload="x">').toString('base64')
      expect((await post(`${base}/api/edit/photo`, { ...photo, password: 'wrong' })).status).toBe(403)
      expect((await post(`${base}/api/edit/photo`, { ...photo, path: '/images/../../server.js' })).status).toBe(400)
      expect((await post(`${base}/api/edit/photo`, { ...photo, path: '/favicon.svg' })).status).toBe(400)
      expect((await post(`${base}/api/edit/photo`, { ...photo, data: notJpeg })).status).toBe(400)
      expect(github).not.toHaveBeenCalled()
    })

    it('refuses a photo that the site does not have', async () => {
      const github = vi.fn().mockResolvedValue({ ok: false, status: 404 })
      const base = await start({ ...settings, fetch: github })
      expect((await post(`${base}/api/edit/photo`, { ...photo, path: '/images/new-photo.jpg' })).status).toBe(400)
      expect(github).toHaveBeenCalledTimes(1)
    })

    it('tells the client if GitHub refuses the photo', async () => {
      vi.spyOn(console, 'error').mockImplementation(() => {})
      const github = vi
        .fn()
        .mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({ sha: 'abc123' }) })
        .mockResolvedValueOnce({ ok: false, status: 403, text: async () => 'Resource not accessible' })
      const base = await start({ ...settings, fetch: github })
      expect((await post(`${base}/api/edit/photo`, photo)).status).toBe(502)
    })
  })

  it('tells the client if GitHub refuses the issue', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const github = vi.fn().mockResolvedValue({ ok: false, status: 401, text: async () => 'Bad credentials' })
    const base = await start({ ...settings, fetch: github })
    expect((await post(`${base}/api/edit/changes`, { password: 'kiwi', changes })).status).toBe(502)
  })
})
