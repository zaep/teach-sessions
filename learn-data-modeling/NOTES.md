# Notes

## Learner
- Computer scientist, 10+ yrs BI/data analyst (from learn-expo-rn). Strong SQL, some Python (uv/uvx), Windows 11. Don't explain SQL or general software engineering.
- Background is mostly web analytics in one-big-table (OBT) models on Hive/Impala; has also worked with the SQL Server warehouse being migrated. Use hits/sessions as the bridge; treat OBT as a legitimate choice with trade-offs, not a mistake.
- Work migration: a decade-old MS SQL Server / T-SQL warehouse, star-like with Inmon-like parts, to Iceberg, Trino, dbt, Dagster. Exercises: DuckDB via `uvx --from duckdb-cli duckdb`.
- Community preference for this topic: not asked yet (declined for TDD, accepted for Expo).

## Working notes
- Kimball vs Medallion tension to teach explicitly (lesson 7): Databricks describes gold as "often highly aggregated", Kimball insists on atomic facts. Databricks also says gold is modelled "using a dimensional model". dbt's marts guide advises heavy denormalization, explicitly unlike a traditional Kimball star.
- Fivetran star-vs-OBT benchmark: wide table 25-50% faster on Redshift, Snowflake, BigQuery. Doesn't test Trino. Vendor test: don't overclaim.
- Keep exercise SQL portable to Trino (avoid DuckDB-only syntax in the queries the learner writes).
- Assets copied from learn-tdd (style, quiz, reveal), plus `.rows` for sample table rows.
- Quiz options: same word count, similar length.
- To verify: Trino's DECIMAL division rounds to a limited scale (DuckDB returned DOUBLE for the lesson 1 allocation), so the ported query may need a cast.

## Teaching approach
- Every lesson: teach one concept, then critique something with it (a legacy table or an agent's proposal). Verdict format: accept / reject / amend, plus what goes wrong otherwise.
- The learner's TDD course uses the same "verdict plus reason" format for agent proposals; reuse it.
- Spine: Margy Ross, "Fistful of Flaws". `reference/design-review-checklist.html` holds all of it, tagged with the lesson that covers each item.
- Deviation is not automatically a flaw. Ask: deliberate? what does it cost? fix now or after the migration?
- Ask what the learner means by "Inmon-like" before writing lesson 4.

## Planned arc (adjust to learning records)
1. Grain (0001, done)
2. Reading a star: business process, facts, dimensions; Kimball's four steps, used forwards (design) and backwards (review)
3. Reviewing fact tables: additivity, year-to-date columns, text and flags, header/line, fact table types
4. Reviewing dimensions: codes, hierarchies, snowflaking; Kimball vs Inmon and judging a hybrid
5. History: surrogate keys, SCD types 1 and 2
6. Conformed dimensions and the bus matrix: finding inconsistencies across a grown warehouse
7. Medallion: mapping legacy layers to bronze/silver/gold and dbt staging/intermediate/marts
8. What changes on Trino/Iceberg compared with SQL Server (keys, constraints, indexes, partitioning), and star vs OBT. Research needed.
9. Capstone: review an agent's proposal for a flawed legacy schema and write the review
