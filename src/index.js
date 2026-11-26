import express from "express";
import courseRoutes from "./routes/course.route.js";

const app = express();
const PORT = 3030;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World ");
});

app.use("/courses", courseRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});