# Lesson 1 exercise done; shared-state bug in their Cart

The learner completed lesson 1's optional pytest exercise (`examples/lesson1/`): two passing tests, and they split out an `Item` class on their own initiative. Their `Cart` declares `items = []` as a class attribute, so all carts share one list; the tests passed only because of execution order. They have not yet shown they can answer a seam question. Lesson 2 (choosing seams) uses this bug as its hands-on exercise and drills accept/reject verdicts plus a written "catches / misses" reply.

**Evidence**: code in `examples/lesson1/` on 2026-12-14; bug confirmed by running `Cart().total()` after another cart was used (returned 20, expected 0).

**Implications**: they're comfortable running pytest, so later lessons can include short hands-on steps. Test isolation (shared state between tests) is a possible topic for the smells drill (lesson 4). Next session: check whether they fixed the bug and how they did on the lesson 2 quiz before starting lesson 3 (test doubles).
