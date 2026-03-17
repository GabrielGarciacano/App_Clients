import express from "express";
import cors from "cors";
import { ENV } from "./config/env";
import { clerkMiddleware, User } from '@clerk/express'

const app = express();



app.use(cors({  origin: ENV.FRONTEND_URL    }))
app.use(clerkMiddleware()); // auth object will be attached to the req
app.use(express.json()); //parses json request bodies.
app.use(express.urlencoded({ extended: true })) // parses form data (like HTML forms)


app.get("/", (req, res) =>{
    res.json({ message: "Welcome to App :)",
        endpoints: {
            users: "/api/users",
            products: "/api/products",
            comments: "/api/comments",
        }
    });
});

app.listen(ENV.PORT, () => console.log("Server is up and running on PORT: ", ENV.PORT));