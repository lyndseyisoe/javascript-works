const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function run() {
    try {
        await client.connect();
        console.log("Connected to MongoDB");

        const db = client.db("myDatabase");
        const collection = db.collection("users");

        await collection.insertOne({ name: "Lyndsey", age: 20 });

        const data = await collection.find().toArray();
        console.log(data);

    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

run();