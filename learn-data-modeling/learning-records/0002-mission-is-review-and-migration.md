# Mission shift: reviewing an existing star-like warehouse, not converting wide tables

The learner clarified that the migration moves a decade-old MS SQL Server warehouse (already using facts and dimensions, partly Inmon-like) to Iceberg/Trino/dbt. They have worked with that warehouse, though most of their experience is web analytics. Reviewing existing designs and agents' proposals is now a primary goal, so every lesson should include a critique drill, not only design.

**Evidence**: stated by the learner on 2026-12-25; MISSION.md updated to match.

**Implications**: corrects the assumption in LR-0001 that the migration starts from Hive/Impala wide tables. What "Inmon-like" means in their warehouse is still unknown (snowflaked dimensions? a normalized core layer? something else?): ask, because it decides the emphasis of lesson 4.
