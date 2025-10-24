import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { serve } from 'inngest/express';

import connectDB from './config/db.js';
import { functions, inngest } from './inngest/index.js';

await connectDB();

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => res.send('Hello World!'));

app.use('/api/inngest', serve({ client: inngest, functions }));

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
