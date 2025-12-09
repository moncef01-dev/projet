import Spice from "../models/Spice.js";

async function getAllSpices(req, res, next) {
    try {
        const allSpices = await Spice.find({})
        if(allSpices.length === 0) return res.status(404).json({message: "Nothing found"})
        return res.status(200).json(allSpices)
    } catch (error) {
        console.error(error);
    }
}

async function createSpice(req, res, next) {
    try {
        const newSpice = new Spice(req.body)
        const createdSpice = await newSpice.save()
        if(!createdSpice) return res.status(400).json({message: "Nothing Created"})
        return res.status(201).json(createdSpice)
    } catch (error) {
        console.error(error);
    }
}

export {
    getAllSpices,
    createSpice
}