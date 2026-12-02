import mysql.connector

connection = mysql.connector.connect(
    host="localhost",
    user="root",
    password="12345",
    database="earthmind_db"
)

print("Database Connected Successfully!")
