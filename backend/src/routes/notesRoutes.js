import express from 'express';
import { createnotes, getAllnotes,getnotesByID, updatenotes ,deletenotes} from '../controllers/notesController.js';
const router = express.Router();
router.get("/",getAllnotes);
router.get("/:id",getnotesByID);

router.post("/",createnotes);


router.put("/:notesid",updatenotes);

router.delete("/:id",deletenotes);



export default router;