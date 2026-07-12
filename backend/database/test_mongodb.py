from database.mongodb import MongoDB

db = MongoDB.connect()

print(db.list_collection_names())