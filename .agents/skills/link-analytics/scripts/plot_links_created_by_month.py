#!/usr/bin/env python3
import argparse
import os
import re
import sys
from pathlib import Path

try:
    import psycopg2
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
except ImportError as exc:  # pragma: no cover - runtime dependency check
    print(f"Missing dependency: {exc}", file=sys.stderr)
    print("Install requirements first: pip install psycopg2-binary matplotlib", file=sys.stderr)
    sys.exit(1)


def load_database_url(start_dir: Path) -> str:
    env_value = os.environ.get("DATABASE_URL")
    if env_value:
        return env_value

    env_files = [".env", ".env.local", ".env.development", ".env.production"]
    for directory in [start_dir, *start_dir.parents]:
        for filename in env_files:
            env_path = directory / filename
            if env_path.exists():
                content = env_path.read_text(encoding="utf-8")
                for line in content.splitlines():
                    line = line.strip()
                    if not line or line.startswith("#"):
                        continue
                    if line.startswith("DATABASE_URL="):
                        value = line.split("=", 1)[1].strip().strip('"').strip("'")
                        if value:
                            return value
    raise RuntimeError(
        "No DATABASE_URL found. Set DATABASE_URL in the environment or add it to a local .env file."
    )


def fetch_monthly_counts(connection_string: str):
    with psycopg2.connect(connection_string) as conn:
        with conn.cursor() as cur:
            cur.execute(
                """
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
                """
            )
            return cur.fetchall()


def plot_counts(month_labels, counts, output_path: Path) -> Path:
    output_path.parent.mkdir(parents=True, exist_ok=True)

    fig, ax = plt.subplots(figsize=(10, 5))
    ax.bar(month_labels, counts, color="#2563eb")
    ax.set_title("Links Created by Month (Past 12 Months)")
    ax.set_xlabel("Month")
    ax.set_ylabel("Total Links Created")
    ax.grid(axis="y", linestyle="--", alpha=0.3)
    plt.xticks(rotation=45, ha="right")
    fig.tight_layout()
    fig.savefig(output_path, dpi=200)
    plt.close(fig)
    return output_path


def main() -> None:
    parser = argparse.ArgumentParser(description="Plot link creation counts from a PostgreSQL database")
    parser.add_argument("--output", default="links-created-by-month.png", help="Path to the output PNG image")
    parser.add_argument("--start-dir", default=".", help="Directory to search for .env files")
    args = parser.parse_args()

    start_dir = Path(args.start_dir).resolve()
    output_path = Path(args.output).resolve()

    try:
        connection_string = load_database_url(start_dir)
        rows = fetch_monthly_counts(connection_string)
    except Exception as exc:
        print(f"Failed to query database: {exc}", file=sys.stderr)
        sys.exit(1)

    month_labels = [row[0] for row in rows]
    counts = [int(row[1]) for row in rows]
    output_file = plot_counts(month_labels, counts, output_path)
    print(output_file)


if __name__ == "__main__":
    main()
