import shopdata from '../model/connect.js';
import {chapters, insertChapters, selectChapter} from '../model/chapters.model.js';


const chaptersTableReview = shopdata.run(chapters, (err) => {
    if (err) {
        console.error('This chapter is not available', err);
    } else {
        console.log('This chapter has been completed successfully');
    }
});

//PUT
const newChapter = (req, res) => {
    const {bookId, title, content, order_number} = req.body;

    shopdata.run(insertChapters, [bookId, title, content, order_number], (err) => {
        if (err) {
            console.error('Can not find chapter', err);
            res.status(500).send('Error finding chapter');
        } else {
            console.log('chapter is available');
            res.send('chapter successfully found');
        }
    });
}

const getAllChapters = (req, res) => {
    shopdata.all(selectChapter, [], (err, rows) => {
        if (err) {
            console.error('Could not find chapter', err);
            res.status(500).send('Error fetching out the chapters');
        } else {
            res.json(rows);
        }
    });
}

const getById = (req, res) => {
    const {chapterId} = req.params;
    shopdata.get(selectById, [chapterId], (err, rows) => {
        if (err) {
            console.error('Could not fetchout the chapters', err);
            res.status(500).send('Error fetching out the specific chapter');
        } else {
            res.json(rows);
        }
    });
}

const deleteChapterById = (req, res) => {
    const {chapterId} = req.params;
    shopdata.run(deleteChapter, [chapterId], function (err) {
        if (err) {
            console.error("Error", err.message);
            res.status(500).send("Error deleting the chapter(s)");
        } else {
            console.log(`A chapter has been deleted with the ID ${this.lastID}`);
            res.send(`chapter has been deleted successfully`);
        }
    }); 
}

export {chaptersTableReview, deleteChapterById, getById, getAllChapters, newChapter}