# Mission: Reviewing and modernising a data warehouse with Kimball and Medallion

## Why
At work we're migrating a data warehouse from legacy MS SQL Server / T-SQL to Iceberg, Trino and dbt, orchestrated in Dagster. The warehouse has grown for over a decade. It uses the words fact and dimension, but not in Kimball's sense: "dimensions" are mostly just surrogate keys, many "facts" are SCD2 tables, and some parts are more normalized than others. It needs a design review and probably some redesign. I want to judge both the existing design and proposals from AI agents on their merits, instead of carrying old structures over or rubber-stamping new ones.

## Success looks like
- I can explain what each table in the current warehouse really does, whatever it's called, and which modeling style it resembles.
- Given an existing star schema, I can review it methodically: name each flaw, say what goes wrong because of it, and rank what to fix.
- Given a model proposed by an agent, I can accept, reject or amend each part with reasons, and spot what it left out or assumed.
- I can tell a deliberate deviation from Kimball (such as a normalized layer in the Inmon style) from a flaw, and decide per table: keep, fix now, or fix later.
- I can design a star for a business process with Kimball's four steps, including history and shared dimensions.
- I can say what belongs in bronze, silver and gold, map the legacy layers onto them, and say how that looks in dbt.

## Constraints
- Strong SQL. Has worked with this warehouse, but most experience is web analytics with wide tables and less rigorous modeling.
- Exercises run locally in DuckDB. Point out where T-SQL, Trino, Iceberg or dbt differ.
- Running example: retail sales. Never needs confidential work schemas.
- Short lessons over several sessions.

## Out of scope
- Inmon and Data Vault in depth (enough to recognise them in an existing design and judge a hybrid)
- Dagster orchestration and platform operations
- Line-by-line T-SQL to Trino SQL translation
