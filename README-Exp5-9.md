# FSD Experiments 5–9

Each experiment is in its own folder. Experiments 5 and 6 are independent; Experiments 8 and 9 require a running MongoDB instance.

## Setup

From this folder, install the shared Express and Mongoose dependencies:

```powershell
npm install
```

To use a MongoDB Atlas cluster, set its connection string in the current PowerShell session before starting Experiment 8 or 9:

```powershell
$env:MONGO_URI = "mongodb+srv://<user>:<password>@<cluster>/<database>"
```

Keep real credentials private. Each database experiment has its own default local database: `studentDB` for Experiment 8 and `studentApiDB` for Experiment 9.

## Run an experiment

```powershell
npm run exp5
npm run exp6
npm run exp8
npm run exp9
```

Only start one server at a time when using the default port `3000`. Set `PORT` to choose another port.

## Experiment 5: Node.js CRUD routes

The native `http` server stores items in memory and supports:

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/items` | List items |
| POST | `/items` | Add an item with a JSON `name` |
| PUT | `/items/:id` | Rename an item |
| DELETE | `/items/:id` | Delete an item |

Example request body: `{"name":"Orange"}`. Data resets when the server restarts.

## Experiment 6: Express pages

The Express server reads `home.html`, `about.html`, and `contact.html` from the `Exp6` folder using Node's `fs` module. Visit `/`, `/about`, or `/contact`.

## Experiment 7: MongoDB setup

Follow [Exp7/README.md](./Exp7/README.md) to create the local `studentDB` database and `students` collection.

## Experiment 8: Student CRUD

The server connects to `studentDB` and provides:

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/students/seed` | Insert the five sample students once |
| GET | `/students` | List all students |
| GET | `/students/older-than-20` | Find students whose age is greater than 20 |
| PUT | `/students/:roll/age` | Update a student's age using `$set` (JSON body: `{"age":22}`) |
| DELETE | `/students/:roll` | Delete a student by roll |

## Experiment 9: Student REST API

The server connects to `studentApiDB` and implements:

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/students` | Create a student |
| GET | `/students` | List students |
| PUT | `/students/:id` | Update a student by MongoDB ID |
| DELETE | `/students/:id` | Delete a student by MongoDB ID |

Create and update requests use JSON fields `name`, `roll`, `branch`, and `age`.
