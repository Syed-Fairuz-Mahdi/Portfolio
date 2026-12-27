const REPO = 'Syed-Fairuz-Mahdi/Portfolio'
const BRANCH = 'main'
const FILE = 'src/data/content.json'
let token = ''

async function api(path, body, method) {
  const res = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    method: method || (body ? 'POST' : 'GET'),
    cache: 'no-store',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
    body: body && JSON.stringify(body),
  })
  if (res.ok) return res.json()
  if (res.status === 401) throw new Error('GitHub rejected this token. It may be wrong, expired or revoked.')
  if (res.status === 403 || res.status === 404) throw new Error('This token cannot access the repository. Give it "Contents: Read and write" on Portfolio.')
  throw new Error(`GitHub error ${res.status}. Try again.`)
}
const decode = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\n/g, '')), (c) => c.charCodeAt(0)))

export async function load(t) {
  token = t
  const f = await api(`/contents/${FILE}?ref=${BRANCH}`)
  return { data: JSON.parse(decode(f.content)), sha: f.sha }
}

// One commit holding the content, new uploads, and removal of uploads no longer used
export async function publish(data, pending, sha) {
  const head = (await api(`/git/ref/heads/${BRANCH}`)).object.sha
  const current = await api(`/contents/${FILE}?ref=${head}`)
  if (current.sha !== sha) throw new Error('The site was changed somewhere else since you opened this page. Reload before publishing.')
  const base = (await api(`/git/commits/${head}`)).tree.sha
  const json = JSON.stringify(data, null, 2) + '\n'
  const tree = [{ path: FILE, mode: '100644', type: 'blob', content: json }]
  for (const path of Object.keys(pending)) {
    if (!json.includes(`"${path}"`)) continue
    const blob = await api('/git/blobs', { content: pending[path].base64, encoding: 'base64' })
    tree.push({ path: 'public' + path, mode: '100644', type: 'blob', sha: blob.sha })
  }
  const all = (await api(`/git/trees/${base}?recursive=1`)).tree
  all.filter((f) => f.type === 'blob' && f.path.startsWith('public/uploads/') && !json.includes(`"${f.path.slice(6)}"`))
    .forEach((f) => tree.push({ path: f.path, mode: '100644', type: 'blob', sha: null }))
  const made = await api('/git/trees', { base_tree: base, tree })
  const commit = await api('/git/commits', { message: 'Update content from admin dashboard', tree: made.sha, parents: [head] })
  await api(`/git/refs/heads/${BRANCH}`, { sha: commit.sha }, 'PATCH')
  return (await api(`/contents/${FILE}?ref=${commit.sha}`)).sha
}
