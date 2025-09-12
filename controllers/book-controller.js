import { Author } from "../models/author.js";
import { Book } from "../models/Book.js";


export const bookCreation = async(req,res) => {
    try{
        const book = req.body;
        const newBook = new Book(book);
        newBook.save();
         res.status(201).json({
          success : true,
          data:newBook
      })
    }catch(e){
        console.log(e);
        res.status(500).json({
             success : true,
             message:'Internal failure occure Please try again'
        })
    }
     
}

export const authorCreation = async(req,res) => {
        try{
        const author = req.body;
        const newAuthor = new Author(author);
        newAuthor.save();
        res.status(201).json({
          success : true,
          data:newAuthor
      })
    }catch(e){
        console.log(e);
        res.status(500).json({
             success : true,
             message:'Internal failure occure Please try again'
        })
    }
}

export const bookDetails = async(req,res) => {
    try{
       const book = await Book.findById(req.params.id).populate('author');
       if(!book){
          return res.status(404).json({
              success:false,
              message:"Book not found"
          })
       }
       return res.status(200).json({
        success:true,
        data:book
     })
    }catch(e){
        res.status(500).json({
            "success":false,
            "message":"Internal error occurs"
        })
    }
  
}
