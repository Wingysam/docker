import type { ComposeSpecification } from 'composepilot/compose-spec.ts'
import ingress from 'lib/ingress.ts'
import App from 'lib/App.ts'

const app: ComposeSpecification = {}

app.services = {}
app.services.app = {
  // renovate: datasource=github-releases depName=ghcr.io/actualbudget/actual-server packageName=actualbudget/actual extractVersion=^v(?<version>.+)$
  image: 'ghcr.io/actualbudget/actual-server:26.11.0-alpine',
  volumes: ['/nomad-ssd/actual:/data'],
}
await ingress(app.services.app, {
  hostname: 'actual.wing.lol',
  port: 5006,
  entrypoint: 'ts-https',
})

export const state = await App(app)
