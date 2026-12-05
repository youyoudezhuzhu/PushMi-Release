# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Android users who want the sound already playing on their phone to come out of
Xiaomi / MiPlay speakers at home. Many use a non-Xiaomi phone and do not have
the system-level casting entry point. A meaningful share use two or more
speakers in different rooms and want each room's volume controlled separately.
Existing users also return to this site to download the latest stable APK and
read the update notes.

## Product Purpose

PushMi (推米) sends the phone's currently playing audio over the local Wi-Fi to
MiPlay-compatible speakers. It exists so that the phone can keep doing other
things while music, video or a game continues in the room. Success means a
first-time visitor can tell whether their phone and speaker are supported,
install the APK without confusion, and understand why multiple rooms need Plus.

## Positioning

PushMi makes MiPlay speakers usable from ordinary Android phones, not only
Xiaomi phones with built-in casting. It connects directly over the LAN, supports
several speakers at once, and gives each speaker its own volume. Audio is not
uploaded to a server. The free tier deliberately keeps the core job intact:
two speakers, no account required. Plus is a one-time permanent unlock of the
simultaneous-speaker limit, tied to the buyer's account and restorable on a new
phone after signing in.

## Operating Context

- Phone and speakers must be on the same Wi-Fi; guest networks are discouraged.
- Android 10 (API 29) or newer; speaker must support MiPlay (妙播).
- Core playback is local. Network access is only needed for updates, Plus
  purchase, account restoration and optional online pages.
- The public site is a static GitHub Pages site. Stable and test update
  manifests, fixed APK links and release history are maintained in the same
  release repository.
- The shared Cloudflare account service is `https://license.yiling.win`; app id
  `pushmi`. Accounts are global, licenses are per app. Purchases require a
  verified email so the entitlement can be recovered.
- The Android app already ships a complete in-app account / Plus flow (login,
  register, email verification, password reset, Alipay checkout, restore,
  logout). This surface work is the public web entry point, not a replacement
  for the native flow.

## Capabilities and Constraints

- Free: up to 2 speakers at once, plus per-speaker volume and app-level audio
  selection. Core features work without an account.
- Plus: removes the simultaneous-speaker limit. Current live offer is a single
  permanent plan at ¥14.90 (server-provided; never hardcode this as permanent
  truth in a new surface). Benefits: remove the limit, permanent license.
- Web account: register, login, email verification, password reset, purchase
  status, Alipay checkout QR / link, restore. The secure session is an HttpOnly
  `__Host-*` cookie, so the account page must be served same-origin from
  `license.yiling.win`, not from GitHub Pages.
- The Pages site is static HTML/CSS/JS. It can read `docs/dl/stable.json` for the
  live stable version, checksum and GitHub fallback URL. It cannot set cookies
  for `license.yiling.win`.
- Do not invent testimonials, download counts, benchmarks, compatibility claims,
  prices or availability. The public release repository has no customer quotes
  or press assets.
- Existing app screenshots are real product UI and must remain recognizable;
  they are the primary imagery. Do not fabricate a different app UI in a
  screenshot frame.

## Brand Commitments

- Name: PushMi / 推米.
- The app icon's deep blue-to-violet field, cyan speaker waves, phone and speaker
  silhouette are the core identity. Keep the icon untouched.
- Voice: plain, calm Chinese; explain the local-first, no-cloud-audio promise
  without alarmism. "让手机的声音，在家里响起来" is the existing hero thought.
- The user explicitly asked this redesign to reference Zhiji's public landing
  page (`zhiji.yiling.win`) for editorial section rhythm, serif display Chinese,
  restrained ornament and generous negative space. The palette comes from the
  PushMi app tokens, not Zhiji: soft blue `#4F63B8`, teal `#4A9C90`, neutral
  light `#F3F4F6`, white cards and ink `#22272E`. Never use Zhiji's warm paper
  or brown/brass ground.
- Plus is a supporting upgrade, never the price of entry. The free experience and
  the "no account required" promise stay visible.

## Evidence on Hand

- `docs/assets/icon.png` — production app icon.
- `docs/assets/shot-speakers.webp`, `shot-home.webp`, `shot-settings.webp`,
  `shot-detail.webp` — real app screenshots.
- `docs/dl/stable.json` and `docs/dl/test.json` — live channel manifests.
- Live public offer: `GET https://license.yiling.win/api/v1/apps/pushmi/offers`
  currently returns one permanent `plus` product at ¥14.90 with benefits
  "解除同时推送数量限制" and "永久授权".
- Existing site copy, FAQ and release notes in this repository. No third-party
  testimonials, logos or endorsements exist.

## Product Principles

1. Explain the local-first mechanism before asking for an install.
2. Keep the free path honest and complete; Plus only widens the speaker limit.
3. Make compatibility and setup limits legible before download.
4. Treat the phone-to-speaker relationship as a domestic, tactile experience,
   not a developer tool.
5. Never let account or purchase UI block the core "download and listen" path.

## Accessibility & Inclusion

- Chinese-first, readable at 360 px width; no horizontal scrolling.
- Body text and controls meet WCAG AA contrast on the light neutral ground.
- Every interactive element has a visible focus state; tap targets at least
  44 × 44 CSS px; reduced-motion preference removes non-essential animation.
- Forms keep native labels, autocomplete and validation; errors are announced
  through the existing status region.

## Inferred / To Confirm

- **Inferred:** the requested "账号登录系统接入" means a public web account /
  Plus page, because the Android app already has the complete native flow.
- The web account page lives at `https://pushmi.yiling.win/plus/`. It talks to
  `https://license.yiling.win` over CORS; both are same-site under `yiling.win`,
  so the existing `__Host-pushmi_plus` HttpOnly cookie is first-party and no
  weaker storage token is needed.
- The old `https://license.yiling.win/plus/pushmi/` address stays as a legacy
  entry point. The Pages landing page links to the new address.
- `pushmi.yiling.win` is a Worker custom domain. It serves `/plus/` and the
  client itself, and mirrors the public GitHub Pages site for every other path
  so the canonical site also works there.
