const express = require('express');
const router = express.Router();
const recipeController = require('../controller/recipe');
const userController = require('../controller/user');
const verifyToken = require('../middleware/auth');
const upload = require('../middleware/multer');


router.get('/',(req,res)=>{
    res.send('<h1>this is about page</h1>')
})
router.get('/getrecipes',recipeController.getRecipes);
router.get('/getrecipe/:id',recipeController.getRecipe);
router.post('/addrecipe',verifyToken,upload.single('recipeImage'),recipeController.addRecipe);
router.put('/editrecipe/:id',upload.single('recipeImage'),recipeController.editRecipe);
router.delete('/deleterecipe/:id',recipeController.deleteRecipe);

//user setup
router.post('/signup',userController.signUp)
router.post('/login',userController.login)
router.get('/getuser/:id',userController.getuser)

module.exports = router;