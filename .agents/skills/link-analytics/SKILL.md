---
name: link-analytics
description: Generate a monthly bar chart of link creation activity over the past 12 months by reading the PostgreSQL DATABASE_URL from the local .env file and exporting a PNG image. Use this skill whenever the user asks for a monthly link-growth report, a chart of links created over time, or a PNG visualization of link activity from the app database.
---

# Link Analytics

Use this skill whenever you need to analyze link-creation activity from the application database and turn it into a visual chart.

## Goal

Create a bar chart that shows, for each of the past 12 months, how many links were created during that month. Export the result as a PNG image.

## Workflow

1. Find the database connection string.
   - Look for a DATABASE_URL value in the local environment first.
   - If it is not already exported, search for a local env file such as .env or .env.local in the current project root and its parent directories.
   - If neither is available, stop and tell the user that no database URL was found.

2. Query the database for link creation data.
   - Connect to PostgreSQL using the discovered DATABASE_URL.
   - Read rows from the links table.
   - Filter to links created in the last 12 months.
   - Group the rows by month and count the links created in each month.
   - Include all 12 month buckets, even if some months have zero links.

3. Generate the chart.
   - Use the bundled Python script in scripts/plot_links_created_by_month.py.
   - Save the output to a PNG file such as links-created-by-month.png.
   - If the user specifies another filename or path, honor it.

4. Report back with the chart path.
   - Mention the output file location.
   - If the chart creation fails, explain what went wrong and what needs to be fixed.

## Required dependencies

The bundled script expects these Python packages:
- psycopg2-binary
- matplotlib

If they are missing, install them first with:

```bash
pip install psycopg2-binary matplotlib
```

## Script usage

Run the bundled script like this:

```bash
python scripts/plot_links_created_by_month.py --output links-created-by-month.png
```

If you want to override the default output name, pass a different path with --output.

## Query shape

Use a query equivalent to this pattern:

```sql
WITH month_bounds AS (
  SELECT date_trunc('month', CURRENT_DATE) - (n || ' month')::interval AS month_start
  FROM generate_series(0, 11) AS n
)
SELECT to_char(month_start, 'YYYY-MM') AS month_label,
       COUNT(l.id) AS link_count
FROM month_bounds
LEFT JOIN links l
  ON l.created_at >= month_start
 AND l.created_at < month_start + interval '1 month'
GROUP BY month_start
ORDER BY month_start;
```

## Output expectations

The resulting chart should:
- use the last 12 month buckets on the x-axis
- show the total number of links created in each month on the y-axis
- be exported as a PNG image file
- be based on real data from the database, not mock or synthetic values
