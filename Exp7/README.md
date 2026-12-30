# Experiment 7: MongoDB setup

This experiment prepares the `studentDB` database and its `students` collection for Experiment 8.

## Local MongoDB on Windows

1. Download the MongoDB Community Server MSI from the official MongoDB website.
2. Run the installer, choose **Complete**, and keep **Install MongoD as a Service** enabled.
3. Install MongoDB Compass if it is not already installed.
4. Open Compass and connect to `mongodb://127.0.0.1:27017`.
5. Create a database named `studentDB` and a collection named `students`.

Alternatively, open `mongosh` and run:

```javascript
use studentDB
db.createCollection("students")
```

MongoDB may create the database automatically when Experiment 8 first writes a document, but the commands above create both explicitly.

## MongoDB Atlas

Create a cluster and database user in Atlas, allow your client IP address, and copy the connection string. Set it as `MONGO_URI` before starting Experiment 8. Do not commit database credentials.
