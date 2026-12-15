import { projects } from './projects.js'

export const workPath = '/projects/mwasalaty-express'
export const standalonePaths = ['/media', '/credentials', '/cv', workPath, ...projects.map(({ path }) => path)]
