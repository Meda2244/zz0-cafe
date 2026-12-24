const reservationsService = require("./reservations.service");

exports.getAllReservations = async (req, res) => {
    const reservations = await reservationsService.getAllReservations(req.query)
    res.status(200).json({
        success: true,
        reservationsCount: reservations.length,
        results: reservations.length,
        data: reservations
    })
}

exports.getMyReservations = async (req, res) => {
    const reservations = await reservationsService.getMyReservations(req.user._id)
    res.status(200).json({
        success: true,
        results: reservations.length,
        data: reservations
    })
}

exports.getAvailability = async (req, res) => {
    const availability = await reservationsService.getAvailability(req.query.date)
    res.status(200).json({
        success: true,
        data : availability
    })
}

exports.getOneReservation = async (req, res) => {
    const reservation = await reservationsService.getOneReservation(req.params.reference)
    res.status(200).json({
        success: true,
        data : reservation
    })
}

exports.createReservation = async (req, res) => {
    const reservation = await reservationsService.createReservation(req.body,req.user ? req.user._id : null)
    res.status(201).json({
        success: true,
        message : `your table is booked successfully`,
        data : reservation
    })
}

exports.cancelReservation = async (req, res) => {
    const reservation = await reservationsService.cancelReservation(req.params.reference)
    res.status(200).json({
        success: true,
        message : `booking is cancelled successfully`,
        data : reservation
    })
}
