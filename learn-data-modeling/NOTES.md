# Notes

## Learner
- Computer scientist, 10+ yrs BI/data analyst (from learn-expo-rn). Strong SQL, some Python (uv/uvx), Windows 11. Don't explain SQL or general software engineering.
- Background is web analytics in one-big-table (OBT) models on Hive/Impala. Use hits/sessions as the bridge; treat OBT as a legitimate choice with trade-offs, not a mistake.
- Work target stack: Iceberg, Trino, dbt, Dagster. Exercises: DuckDB via `uvx --from duckdb-cli duckdb`.
- Community preference for this topic: not asked yet (declined for TDD, accepted for Expo).

## Working notes
- Kimball vs Medallion tension to teach explicitly (lesson 6): Databricks describes gold as "often highly aggregated", Kimball insists on atomic facts. Databricks also says gold is modelled "using a dimensional model". dbt's marts guide advises heavy denormalization, explicitly unlike a traditional Kimball star.
- Fivetran star-vs-OBT benchmark: wide table 25-50% faster on Redshift, Snowflake, BigQuery. Doesn't test Trino. Vendor test: don't overclaim.
- Keep exercise SQL portable to Trino (avoid DuckDB-only syntax in the queries the learner writes).
- Assets copied from learn-tdd (style, quiz, reveal), plus `.rows` for sample table rows.
- Quiz options: same word count, similar length.
- To verify: Trino's DECIMAL division rounds to a limited scale (DuckDB returned DOUBLE for the lesson 1 allocation), so the ported query may need a cast.

## Planned arc (adjust to learning records)
1. Grain: what does one row mean? (0001)
2. Facts and dimensions: split a wide table into a star with the four steps
3. Fact types (transaction, periodic snapshot, accumulating snapshot) and additivity
4. History: surrogate keys, SCD types 1 and 2
5. Conformed dimensions and the bus matrix
6. Medallion layers: what belongs in bronze, silver, gold; mapping to dbt staging/intermediate/marts
7. Star vs OBT on Trino/Iceberg: serving layer, partitioning, dynamic filtering
8. Capstone: model web analytics (hits, sessions, users)
