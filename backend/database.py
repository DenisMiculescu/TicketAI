
import sqlite3
import os

from pathlib import Path
from contextlib import closing


DB_PATH = Path(__file__).resolve().parent / os.getenv(
    "TICKETAI_DB_NAME",
    "tickets.db"
)

def get_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row

    return connection


def init_db():
    with closing(get_connection()) as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS tickets (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                description TEXT NOT NULL,
                category TEXT NOT NULL,
                priority TEXT NOT NULL,
                team TEXT NOT NULL,
                summary TEXT NOT NULL,
                suggested_response TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        """)

        connection.commit()


def save_ticket(description, classification):
    with closing(get_connection()) as connection:
        cursor = connection.execute("""
            INSERT INTO tickets (
                description,
                category,
                priority,
                team,
                summary,
                suggested_response
            )
            VALUES (?, ?, ?, ?, ?, ?)
        """, (
            description,
            classification["category"],
            classification["priority"],
            classification["team"],
            classification["summary"],
            classification["suggested_response"]
        ))

        connection.commit()

        return cursor.lastrowid


def get_all_tickets():
    with closing(get_connection()) as connection:
        cursor = connection.execute("""
            SELECT *
            FROM tickets
            ORDER BY id DESC
        """)

        tickets = cursor.fetchall()

        return [dict(ticket) for ticket in tickets]
