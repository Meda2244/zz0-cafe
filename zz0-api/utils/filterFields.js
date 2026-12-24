const filterFields = (fields, excludedData = []) => {
    const excludedDataAllEntity = ['isDeleted','__v']
    const blacklist = [...excludedDataAllEntity, ...excludedData]
    if(!fields) return ""
    return  fields = fields.split(",").filter(f => !blacklist.includes(f)).join(" ")
} 
module.exports = filterFields
