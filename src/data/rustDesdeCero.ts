import { buildCourse, link, task, type CourseSeed } from './helpers'

const BASE = 'https://aprenderust.dev'

const page = (path: string): string => `${BASE}/${path}`

const rustDesdeCeroSeed: CourseSeed = {
  id: 'rust-desde-cero',
  title: 'Rust desde cero',
  provider: 'midudev',
  sourceUrl: BASE,
  level: 'Beginner',
  accent: 'yellow',
  summary:
    'The 26-lesson midudev Rust course in seven modules: from hello world, variables and control flow to ownership, lifetimes, smart pointers and concurrency, with a hands-on exercise in every lesson.',
  tags: ['Rust', 'Ownership', 'Traits', 'Cargo', 'Concurrency'],
  weeks: [
    {
      label: 'Module 1',
      title: 'Primeros pasos',
      theme: 'Write, compile and run your first Rust programs.',
      goal:
        'Install Rust and use variables, primitive types, functions, expressions and control flow to write small programs.',
      days: [
        {
          skill: 'Module 1',
          title: 'Primeros pasos',
          summary: 'Install Rust and cover the basic building blocks of a Rust program.',
          tasks: [
            task(
              'Hola, Rust: tu primer programa',
              30,
              'Install Rust, write your first program, compile and run it with `rustc`, print values with `println!` and add comments.',
              [link('Hola, Rust: tu primer programa', page('hola-mundo'), 'tutorial')],
            ),
            task(
              'Variables y mutabilidad',
              30,
              'Declare variables with `let`, make them mutable with `mut`, shadow values and understand immutable-by-default bindings.',
              [link('Variables y mutabilidad', page('variables-y-mutabilidad'), 'tutorial')],
            ),
            task(
              'Tipos de datos',
              30,
              'Work with Rust scalar and compound types: integers, floats, booleans, characters, tuples, arrays and type annotations.',
              [link('Tipos de datos', page('tipos-de-datos'), 'tutorial')],
            ),
            task(
              'Funciones y expresiones',
              30,
              'Define functions with parameters and return values and see how Rust treats expressions and statements differently.',
              [link('Funciones y expresiones', page('funciones'), 'tutorial')],
            ),
            task(
              'Control de flujo: if, loop, while y for',
              40,
              'Branch with `if`/`else` and loop with `loop`, `while` and `for`, returning values from loops.',
              [link('Control de flujo: if, loop, while y for', page('control-de-flujo'), 'tutorial')],
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 2',
      title: 'Ownership y préstamos',
      theme: 'Learn how Rust manages memory without a garbage collector.',
      goal: 'Explain ownership, borrowing rules, references and string slices, and choose between owned values and borrows.',
      days: [
        {
          skill: 'Module 2',
          title: 'Ownership y préstamos',
          summary: 'Understand move semantics, borrowing and slices.',
          tasks: [
            task(
              'Ownership: quién es dueño de cada valor',
              40,
              'Follow the ownership rules through moves, cloning and function boundaries, and see how values are dropped at the end of scope.',
              [link('Ownership: quién es dueño de cada valor', page('ownership'), 'tutorial')],
            ),
            task(
              'Referencias y préstamos',
              40,
              'Borrow values with `&` and `&mut`, and apply the shared-or-mutable reference rules that the borrow checker enforces.',
              [link('Referencias y préstamos', page('referencias-y-prestamos'), 'tutorial')],
            ),
            task(
              'Slices y el tipo &str',
              40,
              'Use string slices and `&str` versus `String`, plus array slices, without taking ownership of the underlying data.',
              [link('Slices y el tipo &str', page('slices'), 'tutorial')],
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 3',
      title: 'Structs, enums y patrones',
      theme: 'Model your data and handle every case explicitly.',
      goal:
        'Define structs with methods, model alternatives with enums, use `Option` instead of null and match values exhaustively.',
      days: [
        {
          skill: 'Module 3',
          title: 'Structs, enums y patrones',
          summary: 'Group data in structs and match enums, including `Option`.',
          tasks: [
            task(
              'Structs: agrupa tus datos',
              40,
              'Define structs, create instances and use field access and update syntax to group related data.',
              [link('Structs: agrupa tus datos', page('structs'), 'tutorial')],
            ),
            task(
              'Métodos con impl',
              35,
              'Add methods and associated functions to structs with `impl` blocks and pass `&self`, `&mut self` or `self` as needed.',
              [link('Métodos con impl', page('metodos'), 'tutorial')],
            ),
            task(
              'Enums y pattern matching',
              40,
              'Represent variants with enums and destructure values with `match`, `if let` and exhaustive patterns.',
              [link('Enums y pattern matching', page('enums-y-match'), 'tutorial')],
            ),
            task(
              'Option: adiós a null',
              35,
              'Use `Option<T>`, `Some` and `None` to handle missing values and unwrap them safely with pattern matching.',
              [link('Option: adiós a null', page('option'), 'tutorial')],
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 4',
      title: 'Colecciones y errores',
      theme: 'Store collections and recover from failure.',
      goal:
        'Use vectors, strings and hash maps for real data, and return or propagate errors with `Result` and the `?` operator.',
      days: [
        {
          skill: 'Module 4',
          title: 'Colecciones y errores',
          summary: 'Store collections and handle failure with `Result`.',
          tasks: [
            task(
              'Vectores: Vec<T>',
              40,
              'Create and grow vectors, iterate over elements and update values held in a collection.',
              [link('Vectores: Vec<T>', page('vectores'), 'tutorial')],
            ),
            task(
              'Strings en profundidad',
              40,
              'Distinguish `String` from `&str`, push and concatenate text, and iterate over string bytes and characters safely.',
              [link('Strings en profundidad', page('strings'), 'tutorial')],
            ),
            task(
              'HashMap: pares clave-valor',
              40,
              'Create hash maps, insert and read entries and update counts or values with the entry API.',
              [link('HashMap: pares clave-valor', page('hashmaps'), 'tutorial')],
            ),
            task(
              'Manejo de errores: Result y ?',
              45,
              'Use `Result<T, E>` and the `?` operator to return and propagate errors instead of panicking.',
              [link('Manejo de errores: Result y ?', page('manejo-de-errores'), 'tutorial')],
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 5',
      title: 'Genéricos, traits y módulos',
      theme: 'Write reusable abstractions and organize a Cargo project.',
      goal:
        'Use generic types, shared behavior with traits, explicit lifetimes and Cargo modules to structure code.',
      days: [
        {
          skill: 'Module 5',
          title: 'Genéricos, traits y módulos',
          summary: 'Abstract over types and split code into modules and crates.',
          tasks: [
            task(
              'Tipos genéricos',
              45,
              'Write generic functions, structs and enums with type parameters and constrain them where needed.',
              [link('Tipos genéricos', page('genericos'), 'tutorial')],
            ),
            task(
              'Traits: comportamiento compartido',
              45,
              'Define traits, implement them for types and use trait bounds to write functions that accept any compatible type.',
              [link('Traits: comportamiento compartido', page('traits'), 'tutorial')],
            ),
            task(
              'Lifetimes',
              45,
              'Annotate lifetimes on references and functions so borrowed data stays valid without cloning.',
              [link('Lifetimes', page('lifetimes'), 'tutorial')],
            ),
            task(
              'Módulos, crates y Cargo',
              40,
              'Split code into modules, expose items with `pub`, and manage packages, crates and dependencies with Cargo.',
              [link('Módulos, crates y Cargo', page('modulos'), 'tutorial')],
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 6',
      title: 'Rust funcional',
      theme: 'Use closures, iterators and smart pointers.',
      goal:
        'Write concise data pipelines with closures and iterators, and choose between `Box`, `Rc` and `RefCell` for ownership patterns.',
      days: [
        {
          skill: 'Module 6',
          title: 'Rust funcional',
          summary: 'Chain iterator pipelines and handle shared ownership with smart pointers.',
          tasks: [
            task(
              'Closures',
              40,
              'Write closures that capture their environment and pass them to functions or iterator adapters.',
              [link('Closures', page('closures'), 'tutorial')],
            ),
            task(
              'Iteradores',
              40,
              'Use iterator adapters such as `map` and `filter`, consume them with `collect` and `sum`, and write custom iterators.',
              [link('Iteradores', page('iteradores'), 'tutorial')],
            ),
            task(
              'Smart pointers: Box, Rc y RefCell',
              45,
              'Use `Box` for heap allocation and recursive types, `Rc` for shared ownership and `RefCell` for interior mutability.',
              [link('Smart pointers: Box, Rc y RefCell', page('smart-pointers'), 'tutorial')],
            ),
          ],
        },
      ],
    },
    {
      label: 'Module 7',
      title: 'Concurrencia y ecosistema',
      theme: 'Run work in parallel and test it.',
      goal:
        'Use threads and shared state safely, write Rust tests and navigate the surrounding tooling ecosystem.',
      days: [
        {
          skill: 'Module 7',
          title: 'Concurrencia y ecosistema',
          summary: 'Spawn threads, test your code and explore the Rust ecosystem.',
          tasks: [
            task(
              'Concurrencia sin miedo',
              45,
              'Spawn threads, move values into them and coordinate shared state with channels or smart pointers.',
              [link('Concurrencia sin miedo', page('concurrencia'), 'tutorial')],
            ),
            task(
              'Tests en Rust',
              40,
              'Write unit and integration tests with `#[test]`, assertions and `cargo test`, including tests that check errors.',
              [link('Tests en Rust', page('testing'), 'tutorial')],
            ),
            task(
              'El ecosistema de Rust',
              35,
              'Read the lesson map of Rust tooling, crates and Cargo resources, and follow the pointers to the next ecosystem topics.',
              [link('El ecosistema de Rust', page('ecosistema'), 'tutorial')],
            ),
          ],
        },
      ],
    },
  ],
}

export const rustDesdeCero = buildCourse(rustDesdeCeroSeed)
