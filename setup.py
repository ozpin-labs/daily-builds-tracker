#!/usr/bin/env python3
"""
Daily Builds Tracker - Setup Script
Initializes the database and prepares the environment
"""

import sqlite3
import os
from datetime import datetime

def init_database():
    """Initialize SQLite database with schema"""
    db_path = os.path.join(os.path.dirname(__file__), 'tracker.db')
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Read and execute schema
    with open('init_db.sql', 'r') as f:
        schema = f.read()
        cursor.executescript(schema)
    
    conn.commit()
    conn.close()
    
    print(f"✅ Database initialized: {db_path}")
    return db_path

if __name__ == '__main__':
    print("🚀 Daily Builds Tracker - Setup")
    print("-" * 40)
    db_path = init_database()
    print(f"\n✨ Setup complete!")
    print(f"Database: {db_path}")
