const app = require("./src/app")

const connectToDB = require("./src/config/database")

connectToDB()

app.listen(3000, () => {
    console.log("server is running on the 3000 port")
})
