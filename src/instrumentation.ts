import type { Instrumentation } from 'next'

export const onRequestError: Instrumentation.onRequestError = async (
  err,
  request,
  context
) => {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return

  const { getPostHogServer } = await import('./lib/posthog-server')
  const client = getPostHogServer()
  if (!client) return

  await client.captureExceptionImmediate(err, {
    distinctId: 'server',
    properties: {
      $current_url: request.path,
      request_method: request.method,
      router_kind: context.routerKind,
      route_path: context.routePath,
      route_type: context.routeType,
      render_source: context.renderSource,
    },
  })
}
