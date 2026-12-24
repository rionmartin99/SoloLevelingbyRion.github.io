/*
CHANGELOG:
v1.0.44 - 2026-12-24 - Feature - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for per-quest assistant grading locks.
v1.0.43 - 2026-12-24 - Feature - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for Personal Gate Target, priority-sorted checklist & Peer-Tutorial nudge.
v1.0.42 - 2026-12-23 - UX Polish - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for submit loading spinners.
v1.0.41 - 2026-12-23 - Polish - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1.
v1.0.40 - 2026-12-23 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for ongoing repeatable quests.
v1.0.39 - 2026-12-23 - Reliability - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for Assistant Duty error guard, version badge & JobSkills term sync.
v1.0.38 - 2026-12-22 - Hotfix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 to fix blank Assistant Attendance tab.
v1.0.37 - 2026-12-22 - Performance - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for instant Assistant Attendance loading.
v1.0.36 - 2026-12-22 - Polish - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for cleaner certificate layout.
v1.0.35 - 2026-12-22 - Visual Overhaul - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for luxury wavy-gold certificates & faceted SVG badges.
v1.0.34 - 2026-12-22 - Feature - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for certificate badges, License display & themed certificates.
v1.0.33 - 2026-12-22 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for active-season-only Quest Checklist resolution.
v1.0.32 - 2026-12-22 - Update - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for consecutive absence punishment.
v1.0.31 - 2026-12-22 - Update - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for weekend/holiday attendance blocking.
v1.0.30 - 2026-12-22 - Feature - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for Live Gate Check-In, Weak-Spot Coach & Missing Quests Checklist.
v1.0.29 - 2026-12-22 - Feature - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for integrated Assistant Duty & Attendance system.
v1.0.28 - 2026-12-22 - Enhancement - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.6.1 for Pet Duel Incoming Invite Combat Scout pill.
v1.0.27 - 2026-12-22 - Update - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.3.4 for icon-only guide buttons, Academic Grade wording, and copy cleanup.
v1.0.26 - 2026-12-22 - Fix - Fresh Online Navigation & Cache Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.3.3 and fetched online navigation requests with cache:'no-store' so browsers/PWAs never get stuck on older cached HTML shells.
v1.0.25 - 2026-12-22 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.3.2 so the Job Skills header and 📖 Guide button are always visible on Hunter profiles (even when logged out/scanning QR).
v1.0.24 - 2026-12-22 - Update - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.3.1 for Job Skills Guidebook and pure raw_score Trajectory chart.
v1.0.23 - 2026-12-22 - Feature - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.3.0 for automated self-service Job Skills and VS Mode anti-cheat hardening.
v1.0.22 - 2026-12-22 - Update - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.2.2 for EGS 30/30/40 exam sub-weight rating parity and Final Grade 'In Progress' remark sync.
v1.0.21 - 2026-12-22 - Update - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.2.1 for active-season-only VS Mode and Pet Duel leaderboards.
v1.0.20 - 2026-12-22 - Feature - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.2.0 for seasonal VS Mode Combat Rankings with Pet Duels tab and full uncapped seasonal Pet Duel leaderboards.
v1.0.19 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.1.9 for smooth animated Pet Duel clash replay and K.O. transition.
v1.0.18 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.1.8 for Rematch loading spinner, Pet Duel balance tuning, and E/D-Rank Shield hint.
v1.0.17 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.1.7 for post-duel turn-by-turn battle log, Rematch button, and Shield armed indicator.
v1.0.16 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.1.6 for icon-only forfeit button and confirmation modal.
v1.0.15 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.1.5 for duel invite countdown/delivery fix and single-pet readable skill preview.
v1.0.14 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.1.4 for edgemost exit swipe prompt synchronization.
v1.0.13 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.1.3 for reduced balanced Pet EXP curve.
v1.0.12 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.1.2 for responsive Academic Performance & Pet Card layout.
v1.0.11 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.1.1 for Ranked Pet Duel hunter rewards and prestige badges.
v1.0.10 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.1.0 for sessionToken auth, single-pet Guidebook, and natural swipe navigation.
v1.0.9 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.0.1 for Shadow Pet Guidebook and (?) skill explanations.
v1.0.8 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v2.0.0 for live two-phone Shadow Pet Duel Arena.
v1.0.7 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v1.9.0 for Shadow Companion (Pet) System.
v1.0.6 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v1.8.15 for animated HTML5 Canvas mana smoke engine.
v1.0.5 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v1.8.14 for System HUD theme and on-demand PWA install button.
v1.0.4 - 2026-12-21 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v1.8.13 for mobile headroom/footroom layout fix.
v1.0.3 - 2026-12-20 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v1.8.12 for VS Mode self-registration button update.
v1.0.2 - 2026-12-15 13:03:00 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v1.8.11 for strict prior-term XP carryover leaderboard fix.
v1.0.1 - 2026-12-15 12:56:00 - Fix - Cache Version Bump: Updated CACHE_NAME to hunter-terminal-shell-v1.8.10 so mobile browsers and installed PWAs refresh Hunter Terminal shell and animated sticker assets cleanly.
v1.0.0 - 2026-12-15 10:55:00 - New Feature - Initial Hunter Terminal PWA Service Worker: Added resilient shell caching and network-first navigation while bypassing Google Apps Script and proxy API requests.
*/

const CACHE_NAME = 'hunter-terminal-shell-v2.6.1';
const PRECACHE_URLS = [
    './',
    './manifest.json',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/apple-touch-icon.png'
];

const BYPASS_HOSTS = [
    'script.google.com',
    'script.googleusercontent.com',
    'corsproxy.io',
    'api.allorigins.win',
    'drive.google.com'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) =>
            Promise.allSettled(
                PRECACHE_URLS.map((url) => cache.add(url).catch(() => {}))
            )
        ).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) => key.startsWith('hunter-terminal-shell-') && key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;

    let url;
    try {
        url = new URL(event.request.url);
    } catch (e) {
        return;
    }

    if (BYPASS_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith('.' + host))) {
        return;
    }

    if (url.origin !== self.location.origin) {
        return;
    }

    event.respondWith(
        (event.request.mode === 'navigate'
            ? fetch(event.request, { cache: 'no-store' })
            : fetch(event.request))
            .then((networkRes) => {
                if (networkRes && networkRes.ok) {
                    const copy = networkRes.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
                }
                return networkRes;
            })
            .catch(async () => {
                const cached = await caches.match(event.request);
                if (cached) return cached;
                if (event.request.mode === 'navigate') {
                    return caches.match('./');
                }
                return Response.error();
            })
    );
});
