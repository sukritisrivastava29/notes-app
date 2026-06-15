const Note= require("../models/note");//model

async function handleCreateNote(req, res) {
    const body = req.body;

    if (!body.title || !body.content) {
        return res.status(400).json({
            error: "title and content required",
        });
    }

    const note = await Note.create(body);

    return res.json(note);
}

async function handleGetAllNotes
(req,res){
    const allNotes=await Note.find({});//array of document returned by mongodb
    return res.json(allNotes);
}

async function handleGetNoteById(req, res) {
const Id = req.params.id;
    const note= await Note.findById(Id);
 return res.json(note);
}

async function handleUpdateNote(req, res) {
    const id = req.params.id;
    const body = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
        id,
        body,
        {new:true}
    );

    return res.json(updatedNote);
}

async function handleDeleteNote(req, res) {
    const id = req.params.id;

    const deletedNote = await Note.findByIdAndDelete(id);

    return res.json(deletedNote);
}
module.exports={
    handleCreateNote,
    handleGetAllNotes,
    handleGetNoteById,
    handleUpdateNote,
    handleDeleteNote
}