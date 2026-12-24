const { getAllReservations, getMyReservations, getAvailability, getOneReservation, createReservation, cancelReservation } = require("./reservations.controller");

const protect = require("../../middlewares/auth");
const optionalAuth = require("../../middlewares/optionalAuth");
const role = require("../../middlewares/role");

const router = require("express").Router()

router.route("/").get(protect, role("admin"), getAllReservations).post(optionalAuth, createReservation)
router.route("/availability").get(getAvailability)
router.route("/mine").get(protect, getMyReservations)
router.route("/:reference").get(getOneReservation).delete(cancelReservation)

module.exports = router
