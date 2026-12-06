
import sqlite3

DATABASE = "quotes.db"


def get_connection():
    return sqlite3.connect(DATABASE)


def create_table():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS quotes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            quote TEXT NOT NULL,
            author TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    connection.commit()
    connection.close()


def save_quote(quote, author):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO quotes (quote, author)
        VALUES (?, ?)
    """, (quote, author))

    connection.commit()
    connection.close()


def get_quote_history():
    connection = get_connection()
    connection.row_factory = sqlite3.Row
    cursor = connection.cursor()

    cursor.execute("""
        SELECT * FROM quotes
        ORDER BY id DESC
    """)

    quotes = [dict(row) for row in cursor.fetchall()]

    connection.close()

    return quotes
