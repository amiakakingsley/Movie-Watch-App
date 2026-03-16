import express from "express";

const router = express.Router();

const users = {
    name: "Amiaka Kingsley Dinso",
    age: "29",
    career: "SoftWare Engineer"
}

router.get("/getCurrentUser", (request, response) => {
    response.json(users);
})



export default router;