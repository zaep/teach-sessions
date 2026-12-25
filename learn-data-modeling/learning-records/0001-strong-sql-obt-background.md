# Starting point: strong SQL, wide-table background, has queried but not designed star schemas

The learner has 10+ years in BI, mainly web analytics in one-big-table models on Hive/Impala. They have used fact and dimension tables but never designed them, and say they never studied formal warehouse modeling as much as they should have. Skip SQL and "what is a warehouse"; teach the design method and its vocabulary, starting from problems they know from wide tables.

**Evidence**: self-reported on 2026-12-25.

**Correction**: the work migration starts from a star-like SQL Server warehouse, not from Hive/Impala. See LR-0002.

**Implications**: they probably know double counting from experience but may not know the name for its cause (mixed grain). Lesson 1 tests this. Grain is not yet demonstrated.
