let students = [
  { id: 1, name: "Prajwal", branch: "AIML" },
  { id: 2, name: "Shamanth", branch: "CSE" }
];

// GET students
const getStudents = (req, res) => {
  res.json(students);
};

// POST add student
const createStudent = (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    branch: req.body.branch
  };

  students.push(newStudent);
  res.json(newStudent);
};

// PUT update student
const updateStudent = (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (student) {
    student.name = req.body.name;
    student.branch = req.body.branch;
    res.json(student);
  } else {
    res.send("Student not found");
  }
};

// DELETE student
const deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);

  students = students.filter(s => s.id !== id);

  res.send("Student deleted");
};

//Get the student by id---TASK 6
const getStudentById = (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (student) {
    res.json(student);
  } else {
    res.json({ message: "Student not found" });    //TASK 8
  }
};

module.exports = {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  getStudentById
};