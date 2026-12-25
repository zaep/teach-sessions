# Data Modeling Resources

## Knowledge

### Kimball
- [Book: _The Data Warehouse Toolkit_, 3rd ed., Kimball & Ross](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/books/data-warehouse-dw-toolkit/)
  The standard text on dimensional modeling. Use for: depth on any Kimball topic; the main book to own for this course.
- [Kimball Dimensional Modeling Techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) ([PDF](https://www.kimballgroup.com/wp-content/uploads/2013/08/2013.09-Kimball-Dimensional-Modeling-Techniques11.pdf))
  Official one-paragraph definition of every technique, free. Use for: exact wording and quick lookups.
- [Article: "Declaring the Grain", Ralph Kimball (2003)](https://www.kimballgroup.com/2003/03/declaring-the-grain/)
  Why grain comes first and must be stated in business terms. Use for: lesson 1.
- [Article: "Fables and Facts", Margy Ross (2004)](https://www.kimballgroup.com/2004/10/fables-and-facts/)
  Rebuts common myths (single grain is inflexible, stars are only for summaries). Use for: arguing the case with colleagues.
- [Article: "Fistful of Flaws", Margy Ross (2003)](https://www.kimballgroup.com/2003/10/fistful-of-flaws/)
  The list of flaws the Kimball Group looks for in design reviews. Use for: every review drill; spine of the course.
- [Article: "Differences of Opinion", Margy Ross (2004)](https://www.kimballgroup.com/2004/03/differences-of-opinion/)
  Kimball vs Inmon's Corporate Information Factory, and hybrids. Written from the Kimball side. Use for: lesson 4.
- [Design Tip #95: header/line patterns to avoid (2007)](https://www.kimballgroup.com/2007/10/design-tip-95-patterns-to-avoid-when-modeling-headerline-item-transactions/)
  Two flawed ways to model orders and invoices. Use for: lesson 7.
- [Timespan tracking in fact tables](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/timespan-fact-table/) · [SCD type 2](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/)
  When effective dates belong on a fact (rare) and on a dimension (normal). Use for: judging SCD2 "facts", lesson 3.

### Data Vault
- [Databricks: What is a Data Vault?](https://www.databricks.com/blog/what-is-data-vault)
  Hubs, links and satellites, and placing them in silver with Kimball marts in gold. Vendor page. Use for: recognising the pattern, lessons 4 and 6.

### Medallion
- [Databricks docs: What is the medallion lakehouse architecture?](https://docs.databricks.com/aws/en/lakehouse/medallion)
  What each layer is for, and who uses it. Use for: bronze/silver/gold responsibilities. Written for Databricks, so ignore product-specific advice.
- [Databricks: What is Medallion Architecture?](https://www.databricks.com/blog/what-is-medallion-architecture)
  Adds modeling style per layer (silver closer to 3NF, gold denormalized). Vendor page: use for definitions only.

### dbt
- [How we structure our dbt projects](https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview) · [Marts](https://docs.getdbt.com/best-practices/how-we-structure/4-marts)
  Staging, intermediate, marts. The marts page openly departs from Kimball. Use for: mapping layers to dbt folders.
- [Building a Kimball dimensional model with dbt](https://docs.getdbt.com/blog/kimball-dimensional-model)
  Hands-on tutorial that runs on DuckDB. Use for: building a star in dbt after lesson 5.
- [dbt Trino configurations](https://docs.getdbt.com/reference/resource-configs/trino-configs)
  Use for: carrying exercises over to the work platform.

### Physical platform
- [Trino: Iceberg connector](https://trino.io/docs/current/connector/iceberg.html) · [Trino: dynamic filtering](https://trino.io/docs/current/admin/dynamic-filtering.html) · [Iceberg: partitioning](https://iceberg.apache.org/docs/latest/partitioning/)
  Use for: the physical side of star vs wide table (lesson 9).
- [Fivetran: Star schema vs. OBT](https://www.fivetran.com/blog/star-schema-vs-obt)
  Vendor benchmark on Redshift, Snowflake and BigQuery; wide table 25–50% faster. Use for: the performance argument, with care (Trino not tested).

## Wisdom (Communities)
Preference for this topic not confirmed yet.
- [dbt Community](https://www.getdbt.com/community/join-the-community)
  Slack and forum of practising analytics engineers. Use for: modeling reviews, dbt structure questions.
- [r/dataengineering](https://www.reddit.com/r/dataengineering/)
  Large and opinionated. Use for: "how do people really do this" and migration stories.

## Gaps
- Inmon's own account of his approach: only the Kimball side is listed so far. Find a primary source before lesson 4.
- Trustworthy guidance on moving SQL Server warehouse designs (identity keys, enforced constraints, indexes) to Trino/Iceberg.
- No independent benchmark of star schema vs wide table on Trino + Iceberg found yet.
- No strong primary source yet on dimensional modeling of web analytics (hits, sessions). Check the clickstream material in the _Toolkit_ before the capstone.
