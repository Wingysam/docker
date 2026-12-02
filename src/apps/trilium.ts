import type { ComposeSpecification } from 'composepilot/compose-spec.ts'
import ingress from 'lib/ingress.ts'
import App from 'lib/App.ts'

const app: ComposeSpecification = {}

app.services = {}
app.services.app = {
  // renovate: datasource=github-releases depName=ghcr.io/triliumnext/trilium packageName=TriliumNext/Trilium
  image: 'ghcr.io/triliumnext/trilium:v0.102.1',
  environment: {
    NODE_PATH:
      '/home/node/trilium-data/npm/node_modules:/home/node/trilium-data/npm/custom_modules',
  },
  volumes: [
    '/nomad-ssd/trilium:/home/node/trilium-data',
    '/nomad-ssd/trilium/sessions:/tmp/trilium-sessions',
    '/nomad-ssd/trilium/npm/node_modules:/node_modules',
  ],
}
await ingress(app.services.app, {
  hostname: 'trilium.wing.lol',
  entrypoint: 'ts-https',
})

export const state = await App(app)
