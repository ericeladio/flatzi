import { buildCourse, link, task, type CourseSeed } from './helpers'

const BOOK = 'https://quii.gitbook.io/learn-go-with-tests'

const chapter = (section: string, slug: string): string => `${BOOK}/${section}/${slug}`

const learnGoWithTestsSeed: CourseSeed = {
  id: 'learn-go-with-tests',
  title: 'Learn Go with Tests',
  provider: 'Chris James (quii)',
  sourceUrl: BOOK,
  level: 'Beginner',
  accent: 'yellow',
  summary:
    'The complete quii book in four sections: 21 Go fundamentals chapters, 4 testing fundamentals chapters, 8 chapters that build a real application and 4 questions-and-answers deep dives. Every chapter is a test-first exercise.',
  tags: ['Go', 'TDD', 'Testing', 'HTTP', 'Generics'],
  weeks: [
    {
      label: 'Section 1',
      title: 'Go fundamentals',
      theme: 'Learn the language by writing a test first.',
      goal:
        'Cover Go syntax and idioms through test-first exercises: types, collections, pointers, interfaces, dependency injection, mocking, concurrency, reflection, generics and templates.',
      days: [
        {
          skill: 'Section 1',
          title: 'Go fundamentals',
          summary: 'Twenty-one test-first chapters covering the Go language and standard library.',
          tasks: [
            task(
              'Install Go',
              15,
              'Install a current Go toolchain, set up your workspace and verify it with `go version`.',
              [link('Install Go', chapter('go-fundamentals', 'install-go'), 'tutorial')],
            ),
            task(
              'Hello, World',
              35,
              'Write a failing test for `Hello()`, run `go test`, then make it pass and set up the module with `go mod init`.',
              [link('Hello, World', chapter('go-fundamentals', 'hello-world'), 'tutorial')],
            ),
            task(
              'Integers',
              40,
              'Test an `Add` function, use `go test -v` and add examples to document behavior.',
              [link('Integers', chapter('go-fundamentals', 'integers'), 'tutorial')],
            ),
            task(
              'Iteration',
              40,
              'Test-drive a `Repeat` function and explore benchmarks and coverage.',
              [link('Iteration', chapter('go-fundamentals', 'iteration'), 'tutorial')],
            ),
            task(
              'Arrays and slices',
              60,
              'Build `Sum` with arrays and slices, then add `SumAll` and `SumAllTails` for variable-length input.',
              [link('Arrays and slices', chapter('go-fundamentals', 'arrays-and-slices'), 'tutorial')],
            ),
            task(
              'Structs, methods & interfaces',
              60,
              'Model shapes with structs, add `Perimeter()` and `Area()` methods and use an interface to make area calculations generic.',
              [
                link(
                  'Structs, methods & interfaces',
                  chapter('go-fundamentals', 'structs-methods-and-interfaces'),
                  'tutorial',
                ),
              ],
            ),
            task(
              'Pointers & errors',
              60,
              'Introduce `Wallet` with pointer receivers, then add `Deposit` with `Bitcoin` and an error for invalid amounts.',
              [link('Pointers & errors', chapter('go-fundamentals', 'pointers-and-errors'), 'tutorial')],
            ),
            task(
              'Maps',
              45,
              'Implement a `Dictionary` with `map[string]string`, a custom `ErrNotFound` and `Search`/`Add` methods.',
              [link('Maps', chapter('go-fundamentals', 'maps'), 'tutorial')],
            ),
            task(
              'Dependency Injection',
              45,
              'Refactor greetings to accept an `io.Writer` and test the output with a `bytes.Buffer`.',
              [link('Dependency Injection', chapter('go-fundamentals', 'dependency-injection'), 'tutorial')],
            ),
            task(
              'Mocking',
              60,
              'Define interfaces for sleeping and countdown output, then test `Countdown` without real delays.',
              [link('Mocking', chapter('go-fundamentals', 'mocking'), 'tutorial')],
            ),
            task(
              'Concurrency',
              60,
              'Make `CheckWebsites` concurrent with goroutines and channels, and run tests with the race detector.',
              [link('Concurrency', chapter('go-fundamentals', 'concurrency'), 'tutorial')],
            ),
            task(
              'Select',
              40,
              'Use `select` with `time.After` to add timeouts and test concurrent code deterministically.',
              [link('Select', chapter('go-fundamentals', 'select'), 'tutorial')],
            ),
            task(
              'Reflection',
              50,
              'Use the `reflect` package to walk structs and fields, with tests that check the walk output.',
              [link('Reflection', chapter('go-fundamentals', 'reflection'), 'tutorial')],
            ),
            task(
              'Sync',
              50,
              'Protect shared counters with `sync.Mutex` and coordinate goroutines with `sync.WaitGroup`.',
              [link('Sync', chapter('go-fundamentals', 'sync'), 'tutorial')],
            ),
            task(
              'Context',
              50,
              'Use `context.Context` to cancel slow work and test cancellation with a spy.',
              [link('Context', chapter('go-fundamentals', 'context'), 'tutorial')],
            ),
            task(
              'Intro to property based tests',
              60,
              'Implement Roman numerals with example tests, then add a quick property-based test.',
              [link('Intro to property based tests', chapter('go-fundamentals', 'roman-numerals'), 'tutorial')],
            ),
            task(
              'Maths',
              40,
              'Build a `Clock` from `time.Time` and drive its behavior with table tests.',
              [link('Maths', chapter('go-fundamentals', 'math'), 'tutorial')],
            ),
            task(
              'Reading files',
              50,
              'Test `Count` and `Read` by creating temporary files inside the tests.',
              [link('Reading files', chapter('go-fundamentals', 'reading-files'), 'tutorial')],
            ),
            task(
              'Templating',
              50,
              'Render HTML with `html/template` and test the rendered output.',
              [link('Templating', chapter('go-fundamentals', 'html-templates'), 'tutorial')],
            ),
            task(
              'Generics',
              55,
              'Refactor slice helpers with type parameters and constraints.',
              [link('Generics', chapter('go-fundamentals', 'generics'), 'tutorial')],
            ),
            task(
              'Revisiting arrays and slices with generics',
              45,
              'Use generics to write reusable slice helpers such as `Reduce` for different element types.',
              [
                link(
                  'Revisiting arrays and slices with generics',
                  chapter('go-fundamentals', 'revisiting-arrays-and-slices-with-generics'),
                  'tutorial',
                ),
              ],
            ),
          ],
        },
      ],
    },
    {
      label: 'Section 2',
      title: 'Testing fundamentals',
      theme: 'Go beyond unit tests to acceptance tests and honest fakes.',
      goal:
        'Write acceptance tests against a real HTTP server, scale them with helpers and test without mocks where possible.',
      days: [
        {
          skill: 'Section 2',
          title: 'Testing fundamentals',
          summary: 'Four chapters on acceptance tests, scaling tests, working without mocks and refactoring safely.',
          tasks: [
            task(
              'Introduction to acceptance tests',
              60,
              'Write an acceptance test against a real HTTP server and parse the response.',
              [
                link(
                  'Introduction to acceptance tests',
                  chapter('testing-fundamentals', 'intro-to-acceptance-tests'),
                  'tutorial',
                ),
              ],
            ),
            task(
              'Scaling acceptance tests',
              60,
              'Grow acceptance coverage with a test helper and a domain model.',
              [
                link(
                  'Scaling acceptance tests',
                  chapter('testing-fundamentals', 'scaling-acceptance-tests'),
                  'tutorial',
                ),
              ],
            ),
            task(
              'Working without mocks',
              60,
              'Replace mocks with fakes and real collaborators to keep tests honest.',
              [
                link(
                  'Working without mocks',
                  chapter('testing-fundamentals', 'working-without-mocks'),
                  'tutorial',
                ),
              ],
            ),
            task(
              'Refactoring Checklist',
              20,
              'Review the checklist for safe refactors: small steps, green tests, clear names and removed duplication.',
              [
                link(
                  'Refactoring Checklist',
                  chapter('testing-fundamentals', 'refactoring-checklist'),
                  'tutorial',
                ),
              ],
            ),
          ],
        },
      ],
    },
    {
      label: 'Section 3',
      title: 'Build an application',
      theme: 'Grow one application chapter by chapter.',
      goal:
        'Build an HTTP application with JSON, file IO, CLI packaging, time and WebSockets, testing each step.',
      days: [
        {
          skill: 'Section 3',
          title: 'Build an application',
          summary: 'Eight chapters that build a real Go application from storage to WebSockets.',
          tasks: [
            task(
              'Intro',
              20,
              'Meet the book’s application project and how each chapter will grow it.',
              [link('Intro', chapter('build-an-application', 'app-intro'), 'tutorial')],
            ),
            task(
              'HTTP server',
              60,
              'Build a `PlayerStore` HTTP server with `/league` and `/players/{name}`, tested with `httptest`.',
              [link('HTTP server', chapter('build-an-application', 'http-server'), 'tutorial')],
            ),
            task(
              'JSON, routing and embedding',
              60,
              'Serve JSON, route requests with `http.ServeMux` and embed a `PlayerStore` interface.',
              [link('JSON, routing and embedding', chapter('build-an-application', 'json'), 'tutorial')],
            ),
            task(
              'IO and sorting',
              55,
              'Read and write a league file, sort players with `sort` and use the `io` package.',
              [link('IO and sorting', chapter('build-an-application', 'io'), 'tutorial')],
            ),
            task(
              'Command line & package structure',
              55,
              'Add a CLI command and split the application into packages.',
              [link('Command line & package structure', chapter('build-an-application', 'command-line'), 'tutorial')],
            ),
            task(
              'Time',
              50,
              'Add a `time.Time` clock to the `PlayerStore` and test timestamped records.',
              [link('Time', chapter('build-an-application', 'time'), 'tutorial')],
            ),
            task(
              'Revisiting time, with testing/synctest',
              50,
              'Use Go’s `testing/synctest` to test time-dependent code deterministically.',
              [
                link(
                  'Revisiting time, with testing/synctest',
                  chapter('build-an-application', 'revisiting-time-with-synctest'),
                  'tutorial',
                ),
              ],
            ),
            task(
              'WebSockets',
              60,
              'Add a WebSocket endpoint and test message exchange with a real WebSocket client.',
              [link('WebSockets', chapter('build-an-application', 'websockets'), 'tutorial')],
            ),
          ],
        },
      ],
    },
    {
      label: 'Section 4',
      title: 'Questions and answers',
      theme: 'Deep dives that answer common Go questions.',
      goal: 'Practice OS commands, custom errors, context-aware readers and HTTP handler design.',
      days: [
        {
          skill: 'Section 4',
          title: 'Questions and answers',
          summary: 'Four deep dives on exec, error types, context-aware readers and HTTP handlers.',
          tasks: [
            task(
              'OS Exec',
              45,
              'Run external commands with `os/exec` and test them through a fake command.',
              [link('OS Exec', chapter('questions-and-answers', 'os-exec'), 'tutorial')],
            ),
            task(
              'Error types',
              40,
              'Define custom error types and inspect them with `errors.As` and `errors.Is`.',
              [link('Error types', chapter('questions-and-answers', 'error-types'), 'tutorial')],
            ),
            task(
              'Context-aware Reader',
              50,
              'Wrap an `io.Reader` with a context so reads can be cancelled.',
              [link('Context-aware Reader', chapter('questions-and-answers', 'context-aware-reader'), 'tutorial')],
            ),
            task(
              'Revisiting HTTP Handlers',
              50,
              'Revisit handler design with a server struct and dependency injection.',
              [
                link(
                  'Revisiting HTTP Handlers',
                  chapter('questions-and-answers', 'http-handlers-revisited'),
                  'tutorial',
                ),
              ],
            ),
          ],
        },
      ],
    },
  ],
}

export const learnGoWithTests = buildCourse(learnGoWithTestsSeed)
