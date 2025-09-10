#!/usr/bin/env python3
"""
Script to analyze grocery items data from the CME StretchAI Grocery API database.
This script connects to PostgreSQL, queries the most frequently added grocery items,
and creates a bar chart visualization.
"""

import os
import psycopg2
import pandas as pd
import matplotlib.pyplot as plt
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def connect_to_database():
    """Connect to PostgreSQL database using environment variables."""
    try:
        connection = psycopg2.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            port=os.getenv('DB_PORT', '5435'),
            database=os.getenv('DB_NAME', 'cme_stretchai_grocery'),
            user=os.getenv('DB_USER', 'postgres'),
            password=os.getenv('DB_PASSWORD', 'password')
        )
        print("✅ Successfully connected to PostgreSQL database")
        return connection
    except psycopg2.Error as e:
        print(f"❌ Error connecting to database: {e}")
        return None

def query_frequent_items(connection):
    """Query the most frequently added grocery items across all users."""
    query = """
    SELECT 
        name,
        COUNT(*) as frequency,
        SUM(quantity) as total_quantity,
        COUNT(DISTINCT user_id) as unique_users
    FROM grocery_items 
    GROUP BY name 
    ORDER BY frequency DESC 
    LIMIT 5;
    """
    
    try:
        df = pd.read_sql_query(query, connection)
        print("📊 Query executed successfully")
        return df
    except Exception as e:
        print(f"❌ Error executing query: {e}")
        return None

def create_bar_chart(df):
    """Create a bar chart of the top 5 most frequent grocery items."""
    if df is None or df.empty:
        print("❌ No data available to create chart")
        return
    
    # Set up the plot
    plt.figure(figsize=(12, 8))
    bars = plt.bar(df['name'], df['frequency'], color='skyblue', edgecolor='navy', alpha=0.7)
    
    # Customize the chart
    plt.title('Top 5 Most Frequently Added Grocery Items', fontsize=16, fontweight='bold', pad=20)
    plt.xlabel('Grocery Item', fontsize=12)
    plt.ylabel('Frequency (Number of Times Added)', fontsize=12)
    plt.xticks(rotation=45, ha='right')
    plt.grid(axis='y', alpha=0.3)
    
    # Add value labels on top of bars
    for bar, freq in zip(bars, df['frequency']):
        plt.text(bar.get_x() + bar.get_width()/2, bar.get_height() + 0.1, 
                str(freq), ha='center', va='bottom', fontweight='bold')
    
    # Add additional information
    plt.figtext(0.02, 0.02, f'Total unique users: {df["unique_users"].sum()}', 
                fontsize=10, style='italic')
    plt.figtext(0.02, 0.05, f'Total quantity across all items: {df["total_quantity"].sum()}', 
                fontsize=10, style='italic')
    
    # Adjust layout and save
    plt.tight_layout()
    plt.savefig('grocery_items_analysis.png', dpi=300, bbox_inches='tight')
    print("📈 Chart saved as 'grocery_items_analysis.png'")
    
    # Display the chart
    plt.show()

def print_analysis_summary(df):
    """Print a summary of the analysis."""
    if df is None or df.empty:
        print("❌ No data available for analysis")
        return
    
    print("\n" + "="*60)
    print("📊 GROCERY ITEMS ANALYSIS SUMMARY")
    print("="*60)
    
    for idx, row in df.iterrows():
        print(f"\n{idx + 1}. {row['name']}")
        print(f"   • Frequency: {row['frequency']} times")
        print(f"   • Total Quantity: {row['total_quantity']}")
        print(f"   • Unique Users: {row['unique_users']}")
    
    print(f"\n📈 Total unique users across all items: {df['unique_users'].sum()}")
    print(f"📦 Total quantity across all top items: {df['total_quantity'].sum()}")
    print("="*60)

def main():
    """Main function to run the analysis."""
    print("🚀 Starting CME StretchAI Grocery Items Data Analysis...")
    print("="*50)
    
    # Connect to database
    connection = connect_to_database()
    if not connection:
        return
    
    try:
        # Query frequent items
        df = query_frequent_items(connection)
        
        if df is not None and not df.empty:
            # Print analysis summary
            print_analysis_summary(df)
            
            # Create visualization
            create_bar_chart(df)
        else:
            print("⚠️  No grocery items found in the database.")
            print("   Make sure to add some items through the API first.")
    
    except Exception as e:
        print(f"❌ Error during analysis: {e}")
    
    finally:
        # Close database connection
        if connection:
            connection.close()
            print("\n🔌 Database connection closed")

if __name__ == "__main__":
    main()
