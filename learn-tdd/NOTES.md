# Notes

- Learner has no hands-on testing experience (2026-12-13). Start from first principles; don't assume pytest knowledge.
- Examples in Python / pytest.
- No community: user declined (2026-12-13). Don't suggest one again.
- Primary target: answering Matt Pocock's `/tdd` skill prompts, especially "What's the public interface, and which seams should we test?" with a one-line note per seam on what it catches and what it misses. Use the skill's vocabulary exactly (seam, interface, module, adapter, implementation, depth, vertical slice, tracer bullet) so lessons transfer straight to agent sessions.
- Note: the Pocock skill puts refactoring in the review stage, not inside the red→green loop. Canon TDD (Beck) has an optional refactor step. Mention both; don't confuse the learner.
- Glossary (reference/glossary.html) not created yet: add terms only once the learner has used them correctly.

- Assets: style.css, quiz.js/.css (multiple choice), reveal.js/.css (write-then-compare free recall). Use reveal for "write your reply to the agent" drills.
- Lesson 2/3 use the library `return_book` / `late_fee` example. Lesson 3 resolved its loose ends (email → FakeEmail, today → injected date, loans → InMemoryLoans or test DB). Runnable code in `examples/lesson3/`.
- Run pytest with `uv run --with pytest python -m pytest` (system Python 3.13 has no pytest).
- Hands-on model answers go in `<details>` (styled in style.css).

## Planned arc (adjust to learning records)
1. The loop + "test behaviour through the public interface" (lesson 0001)
2. Seams: what they are, how to pick them, answering the agent's seam question
3. Test doubles: mock only at system boundaries (fake/stub/mock), dependency injection
4. Smells drill: implementation-coupled, tautological, horizontal slicing (interleaved review of 1–3)
5. What to test: test lists, critical paths, complex logic vs. trivial code
6. Capstone: review a real agent TDD session transcript
