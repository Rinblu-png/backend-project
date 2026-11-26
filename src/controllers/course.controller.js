export const getCoursesByQuery = (req, res) => {
  const credit = req.query.credit;
  res.status(200).send(`Credit: ${credit}`);
};

export const getCourseById = (req, res) => {
  const id = req.params.id;
  res.status(200).json({
    id: id,
    name: "Back-End Software Development",
    credit: 3
  });
};

export const createCourse = (req, res) => {
  const { name, credit } = req.body ?? {};
  if (!name) {
    return res.status(400).json({
      message: "Course name is required"
    });
  }
  res.status(201).json({
    message: "Course created successfully",
    data: {
      name: name,
      credit: credit
    }
  });
};