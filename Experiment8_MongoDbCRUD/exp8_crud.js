const mongoose = require('mongoose');

async function runCRUD() {
  try {
    await mongoose.connect('mongodb://localhost:27017/studentDB');
    console.log('MongoDB connected');

    const students = mongoose.connection.db.collection('students');

    const newStudents = [
      { name: 'Dev Patel', age: 19, course: 'CSE' },
      { name: 'Meera Nair', age: 21, course: 'Data Science' },
      { name: 'Aditya Rao', age: 22, course: 'AI & ML' },
      { name: 'Riya Sen', age: 20, course: 'IT' },
      { name: 'Tanvi Joshi', age: 23, course: 'CSE' }
    ];

    // Remove older test entries from previous runs if present
    await students.deleteMany({ name: { $in: ['Dev Patel', 'Meera Nair', 'Aditya Rao', 'Riya Sen', 'Tanvi Joshi'] } });

    // 1. Insert 5 student records
    const inserted = await students.insertMany(newStudents);
    console.log('Inserted count:', inserted.insertedCount);

    // 2. Find all students older than 20
    const olderStudents = await students.find({ age: { $gt: 20 } }).toArray();
    console.log('\nStudents older than 20:');
    console.log(olderStudents);

    // 3. Update a student's age using $set
    const updated = await students.updateOne(
      { name: 'Dev Patel' },
      { $set: { age: 21 } }
    );
    console.log('\nUpdated Dev Patel age, modified:', updated.modifiedCount);

    // 4. Delete one student
    const deleted = await students.deleteOne({ name: 'Riya Sen' });
    console.log('Deleted Riya Sen, count:', deleted.deletedCount);
  } catch (err) {
    console.log('MongoDB error:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

runCRUD();
