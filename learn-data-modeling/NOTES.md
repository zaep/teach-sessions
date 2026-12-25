# Notes

## Learner
- Computer scientist, 10+ yrs BI/data analyst (from learn-expo-rn). Strong SQL, some Python (uv/uvx), Windows 11. Don't explain SQL or general software engineering.
- Background is mostly web analytics in one-big-table (OBT) models on Hive/Impala; has also worked with the SQL Server warehouse being migrated. Use hits/sessions as the bridge; treat OBT as a legitimate choice with trade-offs, not a mistake.
- Work migration: a decade-old MS SQL Server / T-SQL warehouse, star-like with Inmon-like parts, to Iceberg, Trino, dbt, Dagster. Exercises: DuckDB via `uvx --from duckdb-cli duckdb`.
- Community preference for this topic: not asked yet (declined for TDD, accepted for Expo).

## Working notes
- Kimball vs Medallion tension to teach explicitly (lesson 6): Databricks describes gold as "often highly aggregated", Kimball insists on atomic facts. Databricks also says gold is modelled "using a dimensional model". dbt's marts guide advises heavy denormalization, explicitly unlike a traditional Kimball star.
- Fivetran star-vs-OBT benchmark: wide table 25-50% faster on Redshift, Snowflake, BigQuery. Doesn't test Trino. Vendor test: don't overclaim.
- Keep exercise SQL portable to Trino (avoid DuckDB-only syntax in the queries the learner writes).
- Assets copied from learn-tdd (style, quiz, reveal), plus `.rows` for sample table rows.
- Quiz options: same word count, similar length.
- To verify: Trino's DECIMAL division rounds to a limited scale (DuckDB returned DOUBLE for the lesson 1 allocation), so the ported query may need a cast.

## Phone access (asked for on 2026-12-25)
- The learner reads lessons in the Claude mobile app through one artifact: https://claude.ai/artifact/Y6xURdNdnhJ1GsUWRAdhdX (slug `fbe03423-1c99-4885-b31e-f2346a3a10d6`, private to them).
- After every lesson or reference change: `python3 build_artifact.py`, check at 390px wide, then republish `artifact/index.html` as `index.html` to that slug (`publish_files`, with the current `base_version` from `get_artifact`). Never create a second artifact.
- Edit sources in lessons/, reference/ and assets/, not the generated page. Exercises stay in the repo.
- Wide diagrams scroll sideways on phones; put what matters on the left or keep them narrow.

## Teaching approach
- Every lesson: teach one concept, then critique something with it (a legacy table or an agent's proposal). Verdict format: accept / reject / amend, plus what goes wrong otherwise.
- The learner's TDD course uses the same "verdict plus reason" format for agent proposals; reuse it.
- Spine: Margy Ross, "Fistful of Flaws". `reference/design-review-checklist.html` holds all of it, tagged with the lesson that covers each item.
- Deviation is not automatically a flaw. Ask: deliberate? what does it cost? fix now or after the migration?
- Legacy warehouse: see LR-0003. Not an intentional Data Vault (confirmed via its architect); use the comparison only to explain the key/history split. Default target to teach: light silver + Kimball gold. Never ask for real names or data.

## Planned arc (adjust to learning records)
1. Grain (0001, done)
2. Event, thing or key? Classify tables by what a row is, not by name. Exercise: a retail warehouse with the same naming mix-up as the learner's
3. History: surrogate vs durable keys, SCD2, point-in-time joins; SCD2 "facts" and Kimball's rare timespan fact tables
4. Four styles side by side: Kimball, Inmon, Data Vault, wide table. Same data in each; recognise a hybrid
5. Designing a star with the four steps; turning key table + history table into a proper dimension
6. Medallion: which style in which layer; mapping legacy tables to bronze/silver/gold and dbt staging/intermediate/marts
7. Reviewing facts and dimensions: the rest of Fistful of Flaws
8. Conformed dimensions and the bus matrix
9. What changes on Trino/Iceberg compared with SQL Server; star vs OBT. Research needed.
10. Capstone: review an agent's proposal for a legacy schema and write the review
