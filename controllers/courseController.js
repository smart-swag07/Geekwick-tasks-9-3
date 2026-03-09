//TASK 7


let courses = [
  { id: 1, name: "AIML" },
  { id: 2, name: "CSE" }
];

// GET all courses
const getCourses = (req, res) => {
  res.json(courses);
};

// POST create course
const createCourse = (req, res) => {
  const newCourse = {
    id: courses.length + 1,
    name: req.body.name
  };

  courses.push(newCourse);
  res.json(newCourse);
};

// PUT update course
const updateCourse = (req, res) => {
  const id = parseInt(req.params.id);

  const course = courses.find(c => c.id === id);

  if (course) {
    course.name = req.body.name;
    res.json(course);
  } else {
    res.send("Course not found");
  }
};

// DELETE course
const deleteCourse = (req, res) => {
  const id = parseInt(req.params.id);

  courses = courses.filter(c => c.id !== id);

  res.send("Course deleted");
};

module.exports = {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse
};