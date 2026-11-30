import { PostHog } from 'posthog-node'

let client: PostHog | undefined

export function getPostHogServer(): PostHog | undefined {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
  if (!key) return undefined

  if (!client) {
    client = new PostHog(key, {
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
      flushAt: 1,
      flushInterval: 0,
    })
  }

  return client
}
