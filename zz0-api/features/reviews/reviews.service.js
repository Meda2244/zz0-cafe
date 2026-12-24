const AppError = require("../../utils/AppError");
const Reviews = require("./reviews.model");

class reviewsService {
  static #allowFields (obj,...fields){
   const newObj = {}
   fields.forEach(f => newObj[f] = obj[f])
   return newObj
   }

  static async getAllReviews () {
    const reviews = await Reviews.find({}).sort({createdAt : -1})
    const count = reviews.length
    const average = count
        ? Number((reviews.reduce((sum,one) => sum + one.rating,0) / count).toFixed(1))
        : 0
    return {reviews,count,average}
  }

  static async createReview (body,userId) {
    const reviewData = this.#allowFields(body,"name","since","rating","text")
    if(reviewData.since === undefined || reviewData.since === "") reviewData.since = "Guest"
    if(userId) reviewData.user = userId

    const review = await Reviews.create(reviewData)
    return review
  }

  static async deleteReview (id) {
    const review = await Reviews.findByIdAndDelete(id)
    if(!review) throw new AppError(404,`No review found with this id ${id}`)
    return review
  }
}

module.exports = reviewsService
