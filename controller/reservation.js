import errorhandler from "../error/error.js";
import { Reservation } from "../model/reservationSchema.js";

const sendReservation = async (req, res, next) => {
    const { firstName, lastName, email, phone, date, time } = req.body;

    if (!firstName || !lastName || !email || !phone || !date || !time) {
        return next(new errorhandler("Please fill full reservation form", 400));
    }
    try {
        await Reservation.create({ firstName, lastName, email, phone, date, time });
        res.status(200).json({
            success: true,
            message: "Reservation send successfully"
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            const validationErrors = Object.values(error.errors).map(err => err.message);
            return next(new errorhandler(validationErrors.join(", "), 400));
        }
        next(error);
    }
};

export default sendReservation;


