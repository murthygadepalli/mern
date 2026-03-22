import Note from "../models/note.js";

export async function getAllnotes(req,res){
    try{

        const notes = await Note.find().sort({createdAt:-1})
            res.status(200).json(notes);
        

    }catch(error){

        console.error("Error in get all notes controller fetching notes",error);
        res.status(500).json({message :"Internal Sever Error"})


    }
};


export async function getnotesByID(req,res){
   try {

       const notebyid =await Note.findById(req.params.id);
       if(!notebyid) 
       return res.status(404).json({message:"note not found"});

       res.status(200).json(notebyid);

   } catch (error) {

console.error("error in fetching by id notes controller",error);

res.status(500).json({messagge :"internal server error"})

   }
};

export async function createnotes(req,res){

    try{

        const {title,content} = req.body
        const note = new Note({
            title:title,content:content
        });

       const savednote= await note.save()
        res.status(201).json(savednote);

    } catch(error)
    
    {
console.log("Error in create notes controller",error);
res.status(500).json({message:"Internal Server Error"});
    }
};

export async function updatenotes(req,res){
   try {
const {title:title,content:content} =req.body

const updatednote =await Note.findByIdAndUpdate(req.params.notesid,{title:title,content:content},

    {
        new:true,
    }
);
if(!updatednote) {
    return res.status(404).json({message:"note not found"});
}
res.status(200).json({message:updatednote});

   } catch (error) {

console.error("error in update notes controller",error);

res.status(500).json({messagge :"internal server error"})

   }
};

export async function deletenotes(req,res){
   try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id)
    if(!deletedNote){
        return res.status(404).json({message:"note not found"});

    } else {
        res.status(200).json({message:deletedNote});
    }

   } catch(error){

    console.error("error in delete notes controller",error);

res.status(500).json({messagge :"internal server error"})


   }
};