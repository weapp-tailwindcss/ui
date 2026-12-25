import { defineMonorepoConfig } from 'repoctl'

export default defineMonorepoConfig({
  commands: {
    release: {
      hooks: {
        verify: ['build', 'test', 'tsd'],
      },
    },
  },
})
