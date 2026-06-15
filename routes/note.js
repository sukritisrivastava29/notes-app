const express = require("express");
const router=express.Router();

const {
    handleCreateNote,
    handleGetAllNotes,
    handleGetNoteById,
    handleUpdateNote,
    handleDeleteNote
}
    =require("../controllers/note");

router.post("/", handleCreateNote);
router.get("/", handleGetAllNotes);
router.delete("/:id", handleDeleteNote);
router.patch("/:id", handleUpdateNote);
module.exports=router;