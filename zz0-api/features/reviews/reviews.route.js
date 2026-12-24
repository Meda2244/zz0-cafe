const { getAllReviews, createReview, deleteReview } = require("./reviews.controller");

const protect = require("../../middlewares/auth");
const optionalAuth = require("../../middlewares/optionalAuth");
const role = require("../../middlewares/role");

const router = require("express").Router()

router.route("/").get(getAllReviews).post(optionalAuth, createReview)
router.route("/:id").delete(protect, role("admin"), deleteReview)

module.exports = router
