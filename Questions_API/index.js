import express from 'express';
import cors from 'cors';
import * as data from './data.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (request, response) => {
	response.json({ info: 'A simple API for handling the requests for the questions program' })
});
app.get('/questions', data.getQuestions);