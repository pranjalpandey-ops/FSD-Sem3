const mongoose = require('mongoose');

async function createStudentDB() {
  try {
    await mongoose.connect('mongodb://localhost:27017/studentDB');
    console.log('Connected to MongoDB');

    const db = mongoose.connection.db;
    const existing = await db.listCollections({ name: 'students' }).toArray();

    if (existing.length === 0) {
      await db.createCollection('students');
      console.log('students collection created in studentDB');
    } else {
      console.log('students collection already exists in studentDB');
    }
  } catch (err) {
    console.log('Error:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

createStudentDB();
