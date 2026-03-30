// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("myDatabase");db.users.find()
db.users.insertOne({ name: "John", age: 25 })
db.users.find()
db.users.updateOne(
  { name: "Lyndsey" },
  { $set: { age: 21 } }
)
db.users.deleteOne({ name: "John" })






