import { readdirSync } from 'node:fs'
import { dirname, extname, isAbsolute, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const certificateDirectory = join(dirname(fileURLToPath(import.meta.url)), 'public', 'certificates')
const virtualCertificateId = 'virtual:certificates'
const resolvedCertificateId = `\0${virtualCertificateId}`
const certificateExtensions = new Set(['.png', '.jpg', '.jpeg', '.pdf'])

const getCertificateFiles = (directory = certificateDirectory) =>
  readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const filePath = join(directory, entry.name)

      if (entry.isDirectory()) {
        return getCertificateFiles(filePath)
      }

      const extension = extname(entry.name).toLowerCase()
      if (!entry.isFile() || !certificateExtensions.has(extension)) {
        return []
      }

      const name = relative(certificateDirectory, filePath).split(sep).join('/')
      const encodedPath = name.split('/').map(encodeURIComponent).join('/')

      return [{
        name,
        url: `/certificates/${encodedPath}`,
        format: extension.slice(1).toUpperCase(),
      }]
    })
    .sort((first, second) => first.name.localeCompare(second.name, undefined, { sensitivity: 'base' }))

const certificateInventory = () => ({
  name: 'certificate-inventory',
  resolveId(id) {
    return id === virtualCertificateId ? resolvedCertificateId : null
  },
  load(id) {
    return id === resolvedCertificateId
      ? `export default ${JSON.stringify(getCertificateFiles())}`
      : null
  },
  configureServer(server) {
    server.watcher.add(certificateDirectory)

    const refreshInventory = (changedPath) => {
      const relativePath = relative(certificateDirectory, changedPath)
      if (relativePath === '..' || relativePath.startsWith(`..${sep}`) || isAbsolute(relativePath)) {
        return
      }

      const module = server.moduleGraph.getModuleById(resolvedCertificateId)
      if (module) {
        server.moduleGraph.invalidateModule(module)
      }
      server.ws.send({ type: 'full-reload' })
    }

    server.watcher.on('add', refreshInventory)
    server.watcher.on('unlink', refreshInventory)
  },
})

export default defineConfig({
  plugins: [react(), certificateInventory()],
})
