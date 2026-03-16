import express from "express";

const router = express.Router();

router.get("/movies", (request, response) => {
    response.json({message: "this is the list of movies"})
})

export default router;