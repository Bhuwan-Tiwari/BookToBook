const mongoose = require('mongoose')

const connect = async()=>
{
    await mongoose.connect("mongodb://localhost/BOOK-Shop")

}

module.exports = connect
