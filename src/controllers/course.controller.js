
export const getCourses = (req, res) => {
  const credit = req.query.credit;
  res.send(`Credit: ${credit}`);
};

export const getCourseById = (req, res) => {
  const id = req.params.id;
  res.status(200).json({
    id: id,
    name: "Back-End",
    credit: 3
  });
};

export const createCourse = (req, res) => {
  const { name, credit } = req.body;
  res.status(201).json({
    name: name,
    credit: credit
  });
};
