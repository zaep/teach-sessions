# Fixed the Cart shared-state bug test-first; moving on to test doubles

The learner did lesson 2's hands-on step: added `test_a_new_cart_starts_empty_even_after_another_was_used` (public interface only, behaviour-named) and moved `items = []` into `__init__`. So they can follow a red → green step on their own code and observe a bug through a seam rather than through internals. Their lesson 2 quiz score and written seam reply weren't shared, so seam judgement is still unverified; lesson 3 opens with one retrieval question on it.

Lesson 3 (stand-ins at the edges) introduces: system boundary rule, fake / stub / mock, state vs interaction checks, dependency injection, adapter, and a hands-on `FakeEmail` exercise in `examples/lesson3/`.

**Evidence**: `git diff examples/lesson1/` on 2026-12-20.

**Implications**: next session, check `examples/lesson3/test_library.py` for their `FakeEmail` and outer test (did they assert state, all three outcomes?). Ask how the quizzes went in lessons 2–3. Lesson 4 (smells drill) should interleave: private-helper tests, side channels, tautological expectations, over-mocking / `patch` of own code, and shared state between tests.
