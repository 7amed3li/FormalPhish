import sqlite3
import pandas as pd

def dump_db():
    try:
        conn = sqlite3.connect('formalphish.db')
        
        tables = ['messages', 'analysis_results', 'statistics', 'error_logs']
        
        for table in tables:
            print(f"\n{'='*20} {table.upper()} {'='*20}")
            try:
                df = pd.read_sql_query(f"SELECT * FROM {table}", conn)
                if df.empty:
                    print("(Empty)")
                else:
                    print(df.to_markdown(index=False))
            except Exception as e:
                print(f"Error reading {table}: {e}")
                
        conn.close()
    except Exception as e:
        print(f"Error connecting to DB: {e}")

if __name__ == "__main__":
    dump_db()
