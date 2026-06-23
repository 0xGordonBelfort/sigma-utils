# sigma-utils

A lightweight set of framework-agnostic utility functions shared across the Sigma platform — formatting, validation, async helpers, and other small building blocks.

## Features

- 🛠️ Pure, well-typed utility functions
- 🪶 Zero runtime dependencies, tree-shakeable
- 🌐 Works in browser and Node.js
- 🧪 Tested helpers with example usage

## Installation

```bash
npm install sigma-utils
```

## Usage

```js
import { formatNumber, truncate } from "sigma-utils";

formatNumber(1234567);          // "1,234,567"
truncate("hello world", 5);     // "hello…"
```

## Project structure

```
sigma-utils/
├── src/
│   ├── utils/           # Individual utilities (grouped by concern)
│   └── index.js         # Public entry point / barrel exports
├── examples/            # Runnable usage examples
├── tests/               # Utility unit tests
├── package.json
└── README.md
```

## Development

```bash
npm install      # install dependencies
npm test         # run the test suite
```

## Contributing

Issues and pull requests are welcome. Please open an issue to discuss substantial changes before submitting a PR.

## License

[MIT](./LICENSE)
