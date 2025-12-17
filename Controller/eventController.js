import Event from "../Model/eventModel.js";

export const createEvent = async (req, res) => {
    try {
        const { title, description, date, location, capacity } = req.body;
        if (!title || !description || !date || !location || !capacity) {
            return res.status(400).json({message: "Lacking required fields" });
        }
        const event = await Event.create({ 
            title, 
            description, 
            date, 
            location,
            capacity,
         });

        res.status(201).json({ message: "Event created ", data: event });
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};

export const getEvents = async (req, res) => {
    try {
        const events = await Event.find();
        res.status(200).json({message: "All events", data: events});
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};

export const deleteEvent = async (req, res) => {
    try {
        
        const { id } = req.query;
        if ( !id ) {
            return res.status(400).json({ message: "ID is required" });
        }

        const deletedEvent = await Event.findByIdAndDelete(id);
        if ( !deletedEvent ){
            return res.status(404).json({ message: "Event not found" });
        }

        res.status(200).json({ message: "Event deleted successfully", data: deletedEvent });

    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};