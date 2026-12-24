const reviewsService = require("./reviews.service");

exports.getAllReviews = async (req, res) => {
    const {reviews,count,average} = await reviewsService.getAllReviews()
    res.status(200).json({
        success: true,
        results: count,
        average,
        data: reviews
    })
}

exports.createReview = async (req, res) => {
    const review = await reviewsService.createReview(req.body,req.user ? req.user._id : null)
    res.status(201).json({
        success: true,
        message : `your review is saved successfully`,
        data : review
    })
}

exports.deleteReview = async (req, res) => {
    await reviewsService.deleteReview(req.params.id)
    res.status(204).send()
}
