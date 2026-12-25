# The legacy warehouse's table names don't match their Kimball roles

The learner described their warehouse: "dimensions" are mostly just surrogate keys, "facts" and some source views are SCD2, and some parts are more normalized than others. It is not Kimball marts on a normalized Inmon core. They noticed for themselves that an SCD2 "fact" would probably be a dimension in Kimball's terms, so they have a working idea of SCD2 and of the fact/dimension split.

**Evidence**: the learner's own description, 2026-12-25. No table definitions seen.

**Implications**: working hypothesis, NOT confirmed: the design resembles Data Vault (hub = key, satellite = historized attributes), whether or not anyone intended it. Alternatives: plain key-mapping tables plus historized entity tables; or genuine Kimball timespan fact tables. Discriminating evidence: anonymised columns of one "dimension" and one "fact"; whether separate relationship tables, load dates and record sources exist. They want to understand the current design, not necessarily keep it. Teach classification by role before design.

**Update (2026-12-25)**: the learner knows the warehouse's architect and confirms it was not intentionally designed as Data Vault. Treat the resemblance as a way to explain the key/history split only. The learner has heard of Data Vault (2.0) and suspects it's overkill for their team: keep it to recognition level in lesson 4, and don't propose it as the target. The architect is a source for "was this deviation deliberate?" questions.
