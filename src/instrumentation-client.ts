import posthog from 'posthog-js'

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com'

if (key) {
  posthog.init(key, {
    api_host: host,
    ui_host: process.env.NEXT_PUBLIC_POSTHOG_UI_HOST || 'https://us.posthog.com',
    // Enables App Router pageviews on history changes plus the latest defaults.
    defaults: '2025-05-24',
    capture_pageview: 'history_change',
    capture_pageleave: true,
    person_profiles: 'identified_only',
    // Error tracking: capture unhandled errors and promise rejections.
    capture_exceptions: true,
    // Session replay: record sessions with inputs masked for privacy.
    session_recording: {
      maskAllInputs: true,
    },
    // Only set for headless E2E tests; keeps events from being dropped as bot traffic.
    opt_out_useragent_filter:
      process.env.NEXT_PUBLIC_POSTHOG_OPT_OUT_UA_FILTER === 'true',
    ...(process.env.NEXT_PUBLIC_POSTHOG_ASSET_HOST
      ? { asset_host: process.env.NEXT_PUBLIC_POSTHOG_ASSET_HOST }
      : {}),
  })
}
