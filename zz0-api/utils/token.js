const crypto = require("crypto")

// a small signed token, so a token cannot be changed by hand
const secret = () => {
    const value = process.env.JWT_SECRET
    if (!value) throw new Error("JWT_SECRET is not set in .env")
    return value
}
const b64 = value => Buffer.from(JSON.stringify(value)).toString("base64url")

const sign = payload =>{
    const body = b64({...payload,iat : Date.now()})
    const signature = crypto.createHmac("sha256",secret()).update(body).digest("base64url")
    return `${body}.${signature}`
}

const verify = token =>{
    if(!token || !token.includes(".")) return null
    const [body,signature] = token.split(".")
    const expected = crypto.createHmac("sha256",secret()).update(body).digest("base64url")
    if(signature !== expected) return null
    try{
        const payload = JSON.parse(Buffer.from(body,"base64url").toString())
        if(payload.exp && payload.exp < Date.now()) return null
        return payload
    }catch(error){
        return null
    }
}

module.exports = {sign,verify}
