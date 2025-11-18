const UserModel = require ("../../schemas/userSchemas")

const getUser = async (req, res) => {
    const {id} = req.body

console.log (id, "idididid")

    try {
        const data = await UserModel.findById (id)
     
res.status(200).json(`user: ${data}`)
    } catch (err) {
res.status(500).json(`Something went wrong, please try again ${err}`)
    }
    
}

module.exports =getUser

// From my understanding, this JS file shows you the data of an user by inputting an ID by using GET on Postman.