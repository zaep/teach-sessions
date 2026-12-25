# Mission: Data modeling with Medallion and Kimball

## Why
At work we're replatforming our legacy data processing (Hive/Impala) to Iceberg, Trino and dbt, orchestrated in Dagster. I've spent 10+ years in BI, mostly on web analytics data in one-big-table models, and never gave formal warehouse modeling the time it deserves. I want to bring real modeling skill to that migration instead of carrying the old tables over as they are.

## Success looks like
- I can state the grain of any table in one sentence, and spot columns that don't belong at that grain.
- Given a business process, I can design a star schema with Kimball's four steps and defend each choice.
- I can take one of our wide web analytics tables and decide, with reasons, what becomes a fact, what becomes a dimension, and where a wide table is still the right answer.
- I can say what belongs in bronze, silver and gold, and how that maps to dbt models.
- I can handle history (slowly changing dimensions) and share dimensions across facts.

## Constraints
- Strong SQL; has queried star schemas but never designed one.
- Exercises run locally in DuckDB. Point out where Trino/Iceberg/dbt differ.
- Running example: retail sales. Link back to web analytics where it helps.
- Short lessons over several sessions.

## Out of scope
- Data Vault and Inmon in depth (only enough to know what they are)
- Dagster orchestration and platform operations
- Teaching SQL
