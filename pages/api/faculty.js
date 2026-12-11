import { facultyList } from "../../data/universityData";

export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { department } = req.query;

  if (department && department !== "All") {
    const filtered = facultyList.filter(
      (member) => member.department.toLowerCase() === department.toLowerCase()
    );
    return res.status(200).json(filtered);
  }

  return res.status(200).json(facultyList);
}
