import { buildCourse, link, task, type CourseSeed } from './helpers'

const VIDEO = 'https://www.youtube.com/watch?v=HnFTC2VcO9M'

const at = (seconds: number): string => `${VIDEO}&t=${seconds}s`

const yaziFileManagerSeed: CourseSeed = {
  id: 'yazi-file-manager',
  title: 'Yazi File Manager',
  provider: 'LinuxChad',
  sourceUrl: VIDEO,
  level: 'Beginner',
  accent: 'yellow',
  summary:
    'A 19-minute tour of Yazi, the terminal file manager: installation and shell wrapper, Vim-style navigation, file operations, previews, configuration, themes and plugins. One lesson watching the complete video.',
  tags: ['Yazi', 'Terminal', 'File manager', 'Linux', 'CLI'],
  weeks: [
    {
      title: 'Terminal file manager tour',
      theme: 'One 19-minute video, one sitting.',
      goal:
        'Use Yazi to navigate, preview, organize and configure files from the terminal, and explain how its themes and plugins fit in.',
      days: [
        {
          skill: 'Video tour',
          title: 'Yazi: terminal file manager',
          summary:
            'Watch the complete 19-minute video in one sitting, then revisit the timestamp links for installation, navigation, file operations, previews, configuration and plugins.',
          tasks: [
            task(
              'Introducción',
              19,
              'Watch 0:00–19:26. Install Yazi and its optional dependencies, set up the terminal wrapper, navigate with Vim-style keys, manage files, preview images with Überzug++, edit `yazi.toml`, install themes with `ya pkg`, remap keys and add plugins.',
              [
                link('Full video · Introducción', at(0), 'video'),
                link('Terminal wrapper', at(57), 'video'),
                link('Navigation and previews', at(103), 'video'),
                link('File operations', at(204), 'video'),
                link('Filter, search, sort and tabs', at(466), 'video'),
                link('Image previews and configuration', at(607), 'video'),
                link('Themes, keymaps and plugins', at(781), 'video'),
              ],
              'Install the optional dependencies too; the video treats them as required for the full preview experience.',
            ),
          ],
        },
      ],
    },
  ],
}

export const yaziFileManager = buildCourse(yaziFileManagerSeed)
