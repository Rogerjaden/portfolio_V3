import express from 'express';

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT || 3001);
const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'Rogerjaden';
const LEETCODE_USERNAME = process.env.LEETCODE_USERNAME || 'Rogerjaden';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const ELEVENLABS_VOICE_ID = process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM';
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || '*';

const CACHE_TTL_MS = 15 * 60 * 1000;
let githubCache = { value: null, expiresAt: 0 };
let leetcodeCache = { value: null, expiresAt: 0 };

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (FRONTEND_ORIGIN === '*') {
    res.setHeader('Access-Control-Allow-Origin', '*');
  } else if (origin && origin === FRONTEND_ORIGIN) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

async function githubFetch(url) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'roger-portfolio-v3-api',
  };
  if (GITHUB_TOKEN) headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status}`);
  }
  return response;
}

function lastPageFromLink(linkHeader) {
  if (!linkHeader) return null;
  const last = linkHeader.split(',').find((part) => part.includes('rel="last"'));
  if (!last) return null;
  const match = last.match(/[?&]page=(\d+)/);
  return match ? Number(match[1]) : null;
}

async function getCommitCount(repo) {
  const url = `https://api.github.com/repos/${encodeURIComponent(GITHUB_USERNAME)}/${encodeURIComponent(repo.name)}/commits?author=${encodeURIComponent(GITHUB_USERNAME)}&per_page=1`;
  try {
    const response = await githubFetch(url);
    const rows = await response.json();
    return lastPageFromLink(response.headers.get('link')) ?? rows.length;
  } catch {
    return 0;
  }
}

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/api/github-stats', async (_req, res) => {
  if (githubCache.value && Date.now() < githubCache.expiresAt) {
    return res.json(githubCache.value);
  }
  try {
    const profileRes = await githubFetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}`
    );
    const profile = await profileRes.json();

    const reposRes = await githubFetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?type=owner&per_page=100&sort=updated`
    );
    const repos = await reposRes.json();

    const langCounts = {};
    let totalStars = 0;
    for (const repo of repos) {
      totalStars += Number(repo.stargazers_count || 0);
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    }
    const languages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name]) => name);

    const commitCounts = await Promise.all(repos.map(getCommitCount));
    const stats = {
      username: GITHUB_USERNAME,
      repos: profile.public_repos,
      followers: profile.followers,
      stars: totalStars,
      commits: commitCounts.reduce((acc, n) => acc + n, 0),
      languages,
      updatedAt: new Date().toISOString(),
    };

    githubCache = { value: stats, expiresAt: Date.now() + CACHE_TTL_MS };
    return res.json(stats);
  } catch (err) {
    if (githubCache.value) return res.json({ ...githubCache.value, stale: true });
    return res.status(502).json({ message: 'GitHub stats unavailable', error: err.message });
  }
});

app.get('/api/leetcode', async (req, res) => {
  const user = String(req.query.username || LEETCODE_USERNAME);
  if (leetcodeCache.value && Date.now() < leetcodeCache.expiresAt) {
    return res.json(leetcodeCache.value);
  }
  try {
    const response = await fetch(
      `https://leetcode-stats.tashif.codes/${encodeURIComponent(user)}`
    );
    if (!response.ok) throw new Error(`LeetCode API ${response.status}`);
    const data = await response.json();
    leetcodeCache = { value: data, expiresAt: Date.now() + CACHE_TTL_MS };
    return res.json(data);
  } catch (err) {
    if (leetcodeCache.value) return res.json(leetcodeCache.value);
    return res.status(502).json({ message: 'LeetCode stats unavailable', error: err.message });
  }
});

app.post('/api/tts', async (req, res) => {
  if (!ELEVENLABS_API_KEY) {
    return res.status(501).json({ message: 'ELEVENLABS_API_KEY is not configured.' });
  }
  const text = String(req.body?.text || '').slice(0, 600).trim();
  if (!text) return res.status(400).json({ message: 'Missing text' });

  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(ELEVENLABS_VOICE_ID)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': ELEVENLABS_API_KEY,
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_turbo_v2_5',
        }),
      }
    );
    if (!response.ok) {
      return res.status(response.status).json({ message: 'ElevenLabs request failed' });
    }
    const audioBuffer = Buffer.from(await response.arrayBuffer());
    res.setHeader('Content-Type', 'audio/mpeg');
    return res.send(audioBuffer);
  } catch (err) {
    return res.status(502).json({ message: 'TTS failed', error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Roger Portfolio V3 API listening on port ${PORT}`);
});
