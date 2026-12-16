
const express = require("express");
const mongoose = require("mongoose");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

require("dotenv").config();

const Student = require("./Models/Student");

const app = express();

// =================================
// 1. GRAPHQL SCHEMA
// =================================

const schema = buildSchema(`

    type Student {
        id: ID!
        name: String!
        branch: String!
        semester: Int!
        cgpa: Float
    }

    type Query {
        hello: String
        students: [Student!]!
    }

    type Mutation {
        addStudent(
            name: String!
            branch: String!
            semester: Int!
            cgpa: Float
        ): Student!
    }

`);

// =================================
// 2. RESOLVERS
// =================================

const root = {

    // Get hello message
    hello: () => {
        return "Hello from GraphQL!";
    },

    // Fetch all students
    students: async () => {
        return await Student.find();
    },

    // Add new student
    addStudent: async ({ name, branch, semester, cgpa }) => {

        const student = new Student({
            name,
            branch,
            semester,
            cgpa
        });

        return await student.save();
    }

};

// =================================
// 3. GRAPHQL ENDPOINT
// =================================

app.use(
    "/graphql",
    graphqlHTTP({
        schema: schema,
        rootValue: root,
        graphiql: true
    })
);

// =================================
// 4. MONGODB CONNECTION
// =================================

mongoose.connect(process.env.MONGO_URI)

    .then(() => {

        console.log("MongoDB Connected!");

        app.listen(process.env.PORT || 4000, () => {
            console.log(
                `Server running at http://localhost:${process.env.PORT || 4000}/graphql`
            );
        });

    })

    .catch((err) => {

        console.log("MongoDB Connection Error:", err.message);

    });
