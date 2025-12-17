import express from 'express';
import { createEvent, getEvents, deleteEvent } from '../Controller/eventController.js';


const router = express.Router();

router.post('/events', createEvent);
router.get('/events', getEvents);
router.delete('/events', deleteEvent);

export default router;
