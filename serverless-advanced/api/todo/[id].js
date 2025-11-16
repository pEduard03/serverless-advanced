import { connectDB } from '../db.js';
import Todo from '../models/Todo.js';
import { verifyToken } from '../utils/jwt.js';


export default async function handler(req, res) {
const auth = verifyToken(req);
if (!auth) return res.status(401).json({ error: 'Unauthorized' });


await connectDB();
const { id } = req.query;


if (req.method === 'PUT') {
const { text } = req.body;
const updated = await Todo.findOneAndUpdate({ _id: id, userId: auth.userId }, { text }, { new: true });
return res.status(200).json(updated);
}


if (req.method === 'DELETE') {
await Todo.deleteOne({ _id: id, userId: auth.userId });
return res.status(204).end();
}


res.status(405).end();
}