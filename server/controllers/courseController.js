exports.getCourses = async (req, res) => {
  const { search, year, semester, page = 1, limit = 20 } = req.query;

  const filter = {
    $or: [
      { isActive: true },
      { isActive: { $exists: false } }
    ]
  };

  if (year) filter.year = Number(year);
  if (semester) filter.semester = Number(semester);

  if (search) {
    filter.$and = [
      {
        $or: [
          { isActive: true },
          { isActive: { $exists: false } }
        ]
      },
      {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { code: { $regex: search, $options: "i" } }
        ]
      }
    ];

    delete filter.$or;
  }

  const skip = (Number(page) - 1) * Number(limit);

  const courses = await Course.find(filter)
    .populate("department lecturer", "name code fullName email")
    .skip(skip)
    .limit(Number(limit))
    .sort("year semester code");

  const total = await Course.countDocuments(filter);

  res.json({
    courses,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit))
  });
};
module.exports = {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse
};