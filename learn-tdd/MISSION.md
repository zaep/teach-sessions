# Mission: Test-Driven Development for working with AI agents

## Why
I direct AI coding agents (Claude Code with Matt Pocock's `/tdd` skill) that work test-first and stop to ask me things like "What's the public interface, and which seams should we test?". I want to answer those questions confidently and judge whether the tests the agent writes are any good, instead of rubber-stamping them.

## Success looks like
- When the agent proposes seams, I can say which to accept, reject or add, and why (what each catches and what it misses).
- I can read a test the agent wrote and spot the common smells: implementation-coupled, tautological, over-mocked, testing a private method.
- I can name what is worth testing in a feature (critical paths, complex logic) and what isn't.
- I can explain the red → green loop and vertical slicing, and notice when an agent drifts from them.
- I know when a mock/fake belongs (system boundaries) and when it doesn't (my own code).

## Constraints
- No hands-on testing experience yet: start from zero.
- Code examples in Python (pytest).
- Lessons short; learning spread over several sessions.

## Out of scope
- Writing large test suites by hand; the agent does the typing.
- Framework minutiae (pytest plugins, fixtures beyond basics, CI setup) unless a lesson needs them.
- UI / end-to-end browser testing tools.
