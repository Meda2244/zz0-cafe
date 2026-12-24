const AppError = require("../../utils/AppError");
const Reservations = require("./reservations.model");

// the floor of the cafe, the same tables the site draws
const FLOOR = [
    {n : 1, seats : 2, zone : "Window bar"},
    {n : 2, seats : 2, zone : "Window bar"},
    {n : 3, seats : 2, zone : "Window bar"},
    {n : 4, seats : 2, zone : "Window bar"},
    {n : 5, seats : 2, zone : "Centre room"},
    {n : 6, seats : 2, zone : "Centre room"},
    {n : 7, seats : 2, zone : "Centre room"},
    {n : 8, seats : 2, zone : "Centre room"},
    {n : 9, seats : 4, zone : "Centre room"},
    {n : 10, seats : 4, zone : "Centre room"},
    {n : 11, seats : 6, zone : "Corner booth"},
    {n : 12, seats : 8, zone : "Back room"}
]

const firstSlot = 8
const lastSlot = 22
const holdMinutes = 15

class reservationsService {
  static #allowFields (obj,...fields){
   const newObj = {}
   fields.forEach(f => newObj[f] = obj[f]) 
   return newObj
   }

  static #slotList (){
    const slots = []
    for(let hour = firstSlot;hour <= lastSlot;hour++) slots.push(`${String(hour).padStart(2,"0")}:00`)
    return slots
  }

  // the tables already taken on that day and that hour
  static async #takenTables (date,slot){
    const bookings = await Reservations.find({date,slot,status : "confirmed"})
    return bookings.map(one => one.table)
  }

  static async getAllReservations (query) {
    const filter = this.#allowFields(query,"date","status","type")
    Object.keys(filter).forEach(key => filter[key] === undefined && delete filter[key])
    const reservations = await Reservations.find(filter)
    return reservations
  }

  static async getMyReservations (userId) {
    const reservations = await Reservations.find({user : userId}).sort({createdAt : -1})
    return reservations
  }

  static async getAvailability (date) {
    if(!date) throw new AppError(400,`send the day you want to book, like /reservations/availability?date=2026-12-24`)

    const slots = []
    for(const slot of this.#slotList()){
        const taken = await this.#takenTables(date,slot)
        const free = FLOOR.filter(table => !taken.includes(table.n))
        slots.push({
            slot,
            seatsLeft : free.reduce((sum,table) => sum + table.seats,0),
            tablesLeft : free.length
        })
    }

    const zones = [...new Set(FLOOR.map(table => table.zone))]
    return {date,holdMinutes,zones,slots}
  }

  static async getOneReservation (reference) {
    const reservation = await Reservations.findOne({reference : reference.toUpperCase()})
    if(!reservation) throw new AppError(404,`No booking found with this reference ${reference}`)
        return reservation
  }

  static async createReservation (body,userId) {
    const reservationData = this.#allowFields(body,"type","date","slot","party","name","phone","email","notes")
    const taken = await this.#takenTables(reservationData.date,reservationData.slot)

    // the smallest free table that still fits the party
    const table = FLOOR
        .filter(one => !taken.includes(one.n) && one.seats >= reservationData.party)
        .sort((a,b) => a.seats - b.seats)[0]

    if(!table) throw new AppError(409,`No table is free for that many guests at this time, try another hour`)

    reservationData.table = table.n
    reservationData.zone = body.zone || table.zone
    if(userId) reservationData.user = userId

    const reservation = await Reservations.create(reservationData)
    return reservation
  }

  static async cancelReservation (reference) {
    const reservation = await Reservations.findOne({reference : reference.toUpperCase()})
    if(!reservation) throw new AppError(404,`No booking found with this reference ${reference}`)
    if(reservation.status === "cancelled") throw new AppError(400,`this booking is already cancelled`)

    reservation.status = "cancelled"
    reservation.cancelledAt = Date.now()
    await reservation.save()
    return reservation
  }
}

module.exports = reservationsService
