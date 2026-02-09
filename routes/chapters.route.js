import router from "express";
import {chaptersTableReview, deleteChapterById, getById, getAllChapters, newChapter} from '../controller/chapters.controller.js'

const chaptersRouter = router();

chaptersRouter.router('/')
.get(getAllChapters)
.post(newChapter)

chaptersRouter('/:chapterId')
.get(getById)
.delete(deleteChapterById)

export default chaptersRouter;