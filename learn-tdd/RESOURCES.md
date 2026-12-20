# TDD Resources

## Knowledge

- [Article: "Canon TDD" by Kent Beck (2023)](https://newsletter.kentbeck.com/p/canon-tdd)
  The inventor's own short statement of the workflow: test list → one test → make it pass → optionally refactor → repeat, plus the common mistakes. Use for: the loop, what TDD is and isn't.
- [Article: "Test Driven Development" by Martin Fowler (bliki, 2023)](https://martinfowler.com/bliki/TestDrivenDevelopment.html)
  One-page definition and red-green-refactor summary. Use for: a quick, citable definition.
- [Book chapter: "Unit Testing" in _Software Engineering at Google_ (Erik Kuefler)](https://abseil.io/resources/swe-book/html/ch12.html)
  Best long-form argument for testing via public APIs, testing behaviours not methods, state over interactions, no logic in tests. Use for: what a good test looks like.
- [Book excerpt: "Seams" from _Working Effectively with Legacy Code_ by Michael Feathers](https://www.informit.com/articles/article.aspx?p=359417&seqNum=2)
  Origin of the term "seam" ("a place where you can alter behavior in your program without editing in that place") and the "enabling point" ([next page](https://www.informit.com/articles/article.aspx?p=359417&seqNum=3)). Use for: the seams lesson.
- [Article: "Mocks Aren't Stubs" by Martin Fowler (2007)](https://martinfowler.com/articles/mocksArentStubs.html)
  Definitions of dummy, fake, stub, spy, mock (Meszaros vocabulary) and classicist vs mockist styles. Use for: test doubles.
- [Article: "The Practical Test Pyramid" by Ham Vocke (martinfowler.com, 2018)](https://martinfowler.com/articles/practical-test-pyramid.html)
  Long practical tour of test levels; "Test for observable behaviour instead." Use for: what level to test at, unit vs integration.
- [Agent skill: Matt Pocock's `tdd` and `codebase-design` skills (mattpocock-skills plugin v1.3.1)](https://github.com/mattpocock/skills)
  The exact instructions the user's agent follows. Local copy: `~/.claude/plugins/cache/claude-plugins-official/mattpocock-skills/1.3.1/skills/engineering/tdd/` and `.../codebase-design/`. Use for: the vocabulary the agent will use (seam, interface, module, adapter, depth, tracer bullet, vertical slice).
- [Book chapter: "Test Doubles" in _Software Engineering at Google_ (Andrew Trenk, Dillon Bly)](https://abseil.io/resources/swe-book/html/ch13.html)
  Prefer real implementations over doubles, fakes over stubs/mocks, state testing over interaction testing; defines dependency injection and fakes. Use for: the test doubles lesson, the over-mocking smell.
- [Docs: pytest "Get started"](https://docs.pytest.org/en/stable/getting-started.html)
  Use for: hands-on Python exercises.

## Wisdom (Communities)

User opted out of joining a community (2026-12-13). Don't propose communities; answer wisdom-type questions directly, citing practitioner sources (Beck, Fowler, Feathers, Google SWE book).

## Gaps

- No beginner-friendly Python-specific TDD source vetted yet (e.g. Harry Percival's _Obey the Testing Goat_). Check before citing.
