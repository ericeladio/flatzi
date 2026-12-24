import { buildCourse, link, task, type CourseSeed } from './helpers'

const VIDEO = 'https://www.youtube.com/watch?v=Wpma2kD-oBM'
const REPO = 'https://github.com/jersonmartinez/FrameworksWebEnGo'

const at = (seconds: number): string => `${VIDEO}&t=${seconds}s`

const goGinFrameworkSeed: CourseSeed = {
  id: 'go-gin-framework',
  title: 'Go with Gin Framework',
  provider: 'DevOpsea',
  sourceUrl: VIDEO,
  level: 'Beginner',
  accent: 'cyan',
  summary:
    'The DevOpsea Gin course split into two hour-sized blocks on a chapter boundary: set up a Gin project, build servers and routes, handle HTTP requests, render templates and static files, and finish with a multi-page dynamic site.',
  tags: ['Go', 'Gin', 'HTTP', 'Routing', 'Templates'],
  weeks: [
    {
      title: 'The video in two hour blocks',
      theme: 'Two sittings, split once on a chapter boundary.',
      goal:
        'Watch block 1 (66 min) and block 2 (56 min) in order. Each task is one complete chapter from the video; nothing else is required.',
      days: [
        {
          skill: 'Hour block 1 · 66 min',
          title: 'Setup through HTTP request handling',
          summary:
            'One sitting for the first 66 minutes: introduction, Gin features, environment setup, building a web server, routes and HTTP requests. The block ends on a chapter boundary.',
          tasks: [
            task(
              'Go with Gin Framework for Beginners Course',
              4,
              'Watch 0:00–4:12. Meet the instructor, the course map and the companion repository.',
              [
                link('Go with Gin Framework for Beginners Course', at(0), 'video'),
                link('FrameworksWebEnGo · GitHub', REPO, 'code'),
              ],
            ),
            task(
              'Gin Features Overview',
              4,
              'Watch 4:12–8:31. Gin speed and radix-tree routing, middleware support, JSON validation and the framework’s stable web environment.',
              [link('Gin Features Overview', at(252), 'video')],
            ),
            task(
              'Setting Up the Gin Environment',
              7,
              'Watch 8:31–15:25. Check your Go version, create the project directory, install Gin with `go get` and inspect the generated structure.',
              [link('Setting Up the Gin Environment', at(511), 'video')],
            ),
            task(
              'Building a Web Server in Gin',
              16,
              'Watch 15:25–31:10. Create a basic Gin server, manage ports and compare `gin.New()` with `gin.Default()`.',
              [link('Building a Web Server in Gin', at(925), 'video')],
            ),
            task(
              'Creating Routes and Handling Requests in Gin',
              17,
              'Watch 31:10–48:21. Define basic and dynamic routes with parameters, then move route handling into its own file.',
              [link('Creating Routes and Handling Requests in Gin', at(1870), 'video')],
            ),
            task(
              'Managing HTTP Requests in Gin',
              18,
              'Watch 48:21–66:13. Handle GET, POST, PUT and DELETE requests, return different responses and test the API with Thunder Client in VS Code.',
              [link('Managing HTTP Requests in Gin', at(2901), 'video')],
            ),
          ],
        },
        {
          skill: 'Hour block 2 · 56 min',
          title: 'Templates through course wrap-up',
          summary:
            'One sitting for the remaining 56 minutes: HTML templates, static content, multi-page templates, technical capabilities and project ideas, and conclusion. Every chapter stays whole.',
          tasks: [
            task(
              'Using Templates and Loading Static Content in Gin',
              24,
              'Watch 66:13–89:53. Configure Gin’s HTML template engine, serve CSS, images and JavaScript from a static directory, and pass data from handlers to templates.',
              [link('Using Templates and Loading Static Content in Gin', at(3973), 'video')],
            ),
            task(
              'Adapting Complete Templates with Multiple Pages in Gin',
              23,
              'Watch 89:53–112:40. Build a multi-page site with layouts, shared partials, URL parameters and dynamic data rendered by Gin.',
              [link('Adapting Complete Templates with Multiple Pages in Gin', at(5393), 'video')],
            ),
            task(
              'Technical Capabilities and Project Ideas with Gin',
              6,
              'Watch 112:40–118:11. Review Gin’s routing, middleware and request handling capabilities and the project ideas that use them.',
              [link('Technical Capabilities and Project Ideas with Gin', at(6760), 'video')],
            ),
            task(
              'Conclusion of the Gin Framework for Beginners Course',
              3,
              'Watch 118:11–121:15. Recap environment setup, servers, routes, HTTP handling, templates and dynamic apps, then pick next steps.',
              [link('Conclusion of the Gin Framework for Beginners Course', at(7091), 'video')],
            ),
          ],
        },
      ],
    },
  ],
}

export const goGinFramework = buildCourse(goGinFrameworkSeed)
