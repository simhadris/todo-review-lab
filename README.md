# Todo Review Lab

A small, dependency-free Node.js Todo API designed for evaluating automated code-review tools.

## Run it

```bash
npm test
npm start
```

The server listens on `http://localhost:3000`. Send a user identity with the
`x-user-id` header. Seed users are `u1` and `u2`.

## Review scenarios

Each scenario lives on its own branch, based directly on `main`:

| Branch | Expected review finding |
|---|---|
| `review/auth-issue` | Update endpoint does not verify todo ownership |
| `review/null-pointer` | Missing todo is dereferenced before a null check |
| `review/inefficient-query` | Per-row user lookup creates an N+1 query pattern |
| `review/missing-validation` | Create endpoint accepts invalid titles |
| `review/security-issue` | User input is evaluated as JavaScript |
| `review/bad-variable-name` | Cryptic variable names obscure pagination logic |
| `review/unnecessary-style` | Noisy, redundant code-only stylistic churn |

The full issue and pull-request bodies are in [`github/work-items.json`](github/work-items.json).
The intentional defects are for review-tool testing only—do not merge them.

