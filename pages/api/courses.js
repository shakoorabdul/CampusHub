import { coursesAndPosts } from "../../data/universityData";

export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { id } = req.query;

  if (id) {
    const item = coursesAndPosts.find(
      (entry) => entry.id.toLowerCase() === id.toLowerCase()
    );
    if (!item) {
      return res.status(404).json({ message: `Record '${id}' not found` });
    }
    return res.status(200).json(item);
  }

  return res.status(200).json(coursesAndPosts);
}
