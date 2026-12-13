import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { dedup, meshopt, textureCompress } from '@gltf-transform/functions'
import { MeshoptEncoder } from 'meshoptimizer'
import sharp from 'sharp'
import { readFile, unlink } from 'node:fs/promises'
import { join } from 'node:path'

// Keep the original assets for local development. Only publish the packed
// scenes and attribution files. Both loaders use Drei's built-in Meshopt decoder.
function packScenes() {
  return {
    name: 'pack-portfolio-scenes',
    apply: 'build',
    async writeBundle({ dir }) {
      await MeshoptEncoder.ready
      const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
        .registerDependencies({ 'meshopt.encoder': MeshoptEncoder })
      for (const folder of ['desktop_pc', 'planet']) {
        const output = join(dir, folder)
        const source = join(output, 'scene.gltf')
        const doc = await io.read(source)
        await doc.transform(
          dedup(),
          textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 90 }),
          meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 16 })
        )
        await io.write(join(output, 'scene.glb'), doc)
        const { images } = JSON.parse(await readFile(source, 'utf8'))
        for (const name of ['scene.gltf', 'scene.bin', ...images.map(i => i.uri)]) {
          if (name && /^(scene\.(bin|gltf)|textures\/[\w.-]+\.png)$/.test(name)) {
            await unlink(join(output, name))
          }
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), packScenes()],
})
