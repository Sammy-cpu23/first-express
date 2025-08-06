import express from "express"

let users = [
  {
    "id": 1,
    "name": "John Smith",
    "location": "New York, USA"
  },
  {
    "id": 2,
    "name": "Maria Garcia",
    "location": "Madrid, Spain"
  },
  {
    "id": 3,
    "name": "Chen Wei",
    "location": "Beijing, China"
  },
  {
    "id": 4,
    "name": "Amina Diallo",
    "location": "Dakar, Senegal"
  },
  {
    "id": 5,
    "name": "James Wilson",
    "location": "London, UK"
  },
  {
    "id": 6,
    "name": "Sophie Martin",
    "location": "Paris, France"
  },
  {
    "id": 7,
    "name": "Raj Patel",
    "location": "Mumbai, India"
  },
  {
    "id": 8,
    "name": "Emma Johnson",
    "location": "Toronto, Canada"
  },
  {
    "id": 9,
    "name": "Hiroshi Tanaka",
    "location": "Tokyo, Japan"
  },
  {
    "id": 10,
    "name": "Olga Ivanova",
    "location": "Moscow, Russia"
  }
]



const server = express()

server.use(express.json())


server.get('/' , (req , res)=> {
    res.send("HEllonworld")
} )

server.get("/items" , (req, res) => {
    try {
        res.status(200).json(users)
    } catch (error) {
        console.log(error)
        res.status(500).json(error)
    }
})

server.get("/items/:id" , (req, res) => {
    try {

        const {id} = req.params
        console.log(id) 
        const userIdAsNumber = Number(id)
        console.log(userIdAsNumber)
        if( userIdAsNumber == 'NaN') {
        throw new Error("User Id must be a number")
         
        }
        const user = users.filter(user => user.id == id)[0]

        if(!user) {

        res.status(404).json({message : "User not fpund"})
        }
        res.status(200).json(user)

    } catch (error) {
        console.log(error)
        res.status(500).json(error)
    }
})


server.post('/items' , (req,res) => {
    try {
     const userDetails = req.body
 
     if(!userDetails.name) { 
       return res.status(400).json("Please add your name")
    } else if  (!userDetails.location) {
      return  res.status(400).json("Please add your location") 

     }
     const newUser = {
        ...userDetails,
        id : users[users.length - 1].id + 1 
     }
     users.push(newUser)

     res.status(200).json(newUser)
    } catch (error) {
        console.log(error)
        res.status(500).json(error)
    }
})

server.put("/items/:id" , (req,res) => {
    try {
        
        const {id} = req.params
        const {field , value}  = req.body

        const user = users.filter(user => user.id == id)[0]



        if(!user) {
           return res.status(404).json({message : "This user does not exitss"})
        }
        if(!field || !value) {
            
            return res.status(400).json({message : "Bad request 1"})
        }
        
        if(field !== "location" && field !=="name") {
            return res.status(400).json({message : "Bad request 2"})

        }
        user[field] = value
        
        res.status(200).json(user)
    } catch (error) {
        
        console.log(error)
        res.status(500).json(error)
      }
    })


    
    server.delete("/items/:id" , (request , response) => {
      try {
        const {id } = request.params
 

        const user = users.filter((user) => user.id == id)[0]

        if(!user) {
          return response.status(404).json({message : "User is not found"})
        }
        const otherUsers = users.filter((user) => user.id != id )

        console.log(otherUsers)

        users = otherUsers

        return response.status(200).json(user)

      } catch (error) {
    console.log(error)
    res.status(500).json(error)
    
  }
})
server.use((req, res) => {
    res.send("Page not found")
})


server.listen(3000 , function () {
    console.log("Listening on port 3000")
})