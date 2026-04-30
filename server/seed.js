require("dotenv").config();
const connectDB = require("./config/db");
const User = require("./models/User");
const Department = require("./models/Department");
const Course = require("./models/Course");

const seed = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Department.deleteMany();
    await Course.deleteMany();

    const admin = await User.create({
      fullName: "System Admin",
      email: "admin@mmu.ac.ke",
      password: "admin123",
      role: "admin",
      staffNumber: "ADM001"
    });

    const student = await User.create({
      fullName: "Demo Student",
      email: "student@mmu.ac.ke",
      password: "student123",
      role: "student",
      admissionNumber: "MMU/001/2026"
    });

    const lecturer = await User.create({
      fullName: "Dr. Jane Lecturer",
      email: "lecturer@mmu.ac.ke",
      password: "lecturer123",
      role: "lecturer",
      staffNumber: "LEC001"
    });

    const dept = await Department.create({
      school: "School of Science and Information Sciences",
      name: "Department of Computing and IT",
      code: "DCIT",
      description: "Computing, IT and software engineering programs."
    });

    const units = [
      ["CIT101", "Communication Skills", 1, 1],
      ["CIT102", "Introduction to Information Technology", 1, 1],
      ["CIT103", "Computer Applications", 1, 1],
      ["CIT121", "Programming Fundamentals", 1, 2],
      ["CIT122", "Discrete Mathematics", 1, 2],
      ["CIT123", "Web Design Fundamentals", 1, 2],
      ["CIT201", "Data Structures and Algorithms", 2, 1],
      ["CIT202", "Database Systems", 2, 1],
      ["CIT221", "Object Oriented Programming", 2, 2],
      ["CIT222", "Computer Networks", 2, 2],
      ["CIT301", "Software Engineering", 3, 1],
      ["CIT302", "Operating Systems", 3, 1],
      ["CIT321", "Systems Analysis and Design", 3, 2],
      ["CIT322", "Mobile Application Development", 3, 2],
      ["CIT401", "Artificial Intelligence", 4, 1],
      ["CIT402", "Project Management in IT", 4, 1],
      ["CIT421", "Final Year Project", 4, 2],
      ["CIT422", "Cyber Security", 4, 2]
    ];

    await Course.insertMany(
      units.map(([code, title, year, semester]) => ({
        code,
        title,
        year,
        semester,
        department: dept._id,
        lecturer: lecturer._id,
        isActive: true,
        description: `${title} course unit for Maasai Mara University.`
      }))
    );

    console.log("Seed completed successfully");
    console.log("Admin: admin@mmu.ac.ke / admin123");
    console.log("Student: student@mmu.ac.ke / student123");

    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seed();