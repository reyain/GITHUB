import Registration from "../Model/registrationModel.js";
import Event from "../Model/eventModel.js";

export const registerStudent = async (req, res) => {
    try {
        const { studentName, studentEmail, event } = req.body;

        if (!event) {
        return res.status(400).json({ message: 'Event ID is required' });
    }
        const eventRecord = await Event.findById(req.body.event);
        if (!eventRecord) {
            return res.status(404).json({ message: 'Event not found' });
        }

            const count = await Registration.countDocuments ({ event });
            if ( count >= event.capacity ) {
                return res.status(400).json ({ message: 'Event is full' });
            }
        const registration = await Registration.create({
            studentName,
            studentEmail,
            event
    });
        res.status(201).json({ message: "Student created", data: registration });
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};

export const getRegistrations = async (req, res) => {
    try {
        const registration = await Registration.find().populate('event');
        res.status(200).json({message: "All students", data: registration});
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};


export const deleteStudent = async (req, res) => {
    try {
        
        const { id } = req.query;
        if ( !id ) {
            return res.status(400).json({ message: "ID is required" });
        }

        const deletedStudent = await Registration.findByIdAndDelete(id);
        if ( !deletedStudent ){
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({ message: "Student deleted successfully", data: deletedStudent });

    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};