import React, { useActionState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';





      

async function handleAddRecipe(prevData , formData){
    const title = formData.get('title');
    const ingredient = formData.get('ingredient');
    const instructions = formData.get('instructions');
    const recipeImage = formData.get('recipeImage');
    const duration = formData.get('duration');
    const error = {};
    if(!title || title.trim().length<3){
        error.title = "Title must be at least 3 characters long.";
    }
    if(!ingredient || ingredient.trim().length<10){
        error.ingredient = "ingredient must be at least 10 characters long.";
    }
    if(!instructions || instructions.trim().length<10){
        error.instructions = "Instructions must be at least 10 characters long.";
    }
    if(!recipeImage || recipeImage.size > 4 * 1024 * 1024){
        error.recipeImage = "Recipe image is  and must be less than 4MB.";
    }
    if(!duration || duration.trim().length<1){
        error.duration = "duration must be at least 1 character long.";
    }

    if(Object.keys(error).length >0){
        return{
        success:false,
        error
    }
    }
       

    //submit to server post request
    const dataToSend = new FormData();
  dataToSend.append('title', title);
  dataToSend.append('ingredient', ingredient);
  dataToSend.append('instructions', instructions);
  dataToSend.append('duration', duration);
  dataToSend.append('recipeImage', recipeImage);
     
  const recipeId = window.location.pathname.split('/')[2];
  console.log("recipeId in action function:", recipeId);
  try {
    const response = await api.put(`/editrecipe/${recipeId}`, dataToSend, {
     headers: { 
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
        }

    });
    
   
    return { success: true, message: "Recipe added successfully 🎉" };
   
  } catch (err) {
    console.error(err);
    return { success: false, error: { submit: "Failed to add recipe. Please try again." } };
  }
}

export default function EditRecipe() {
    const navigate = useNavigate();
    const [data,formAction,isPending] = useActionState(handleAddRecipe,{
        success:false,
        error:{}
    });
    // const recipeId = window.location.pathname.split('/')[2]; or we can use useParams from react-router-dom
    const recipeId = useParams();
    

    useEffect(()=>{
        const getRecipeDetails = async()=>{
            const response = await api.get(`/getrecipe/${recipeId.id}`);
            let res = response.data.data;
            document.querySelector('#title').value = res.title;
            document.querySelector('#ingredient').value = res.ingredient;
            document.querySelector('#instructions').value = res.instructions;
            document.querySelector('#duration').value = res.duration;
        }
        getRecipeDetails();
    },[])

    useEffect(()=>{
        if(data.success){ 
            navigate('/myrecipe');
        }
    },[data])
  return (
    <div>
      <div className="back-home">
       <Link className='go-back' to={'/myrecipe'}><p>Go Back to Home</p></Link>
      </div>
      <div className="addRecipe-form">
        <h1 className='form-heading'>Edit Recipe</h1>
        <div className="addrecipe-form-content">

            <form action={formAction} >
            <label htmlFor='title'>Title:</label>
            <input type="text" id='title' name='title' required  maxLength={50} />
            {data.error?.title && <p className='form-error'>{data.error?.title}</p>}
            <br />
            <label htmlFor='ingredient'>ingredient:</label>   
            <textarea id='ingredient' name='ingredient'  maxLength={500} ></textarea>
            {data.error?.ingredient && <p className='form-error'>{data.error?.ingredient}</p>}
            <br />
            <label htmlFor='instructions'>Instructions:</label> 
            <textarea id='instructions' name='instructions'  maxLength={1000} ></textarea>
            {data.error?.instructions && <p className='form-error'>{data.error?.instructions}</p>}
            <br />
            <label htmlFor="duration">duration:</label>
            <input type="text" id="duration" name="duration"  maxLength={20} />
            {data.error?.duration && <p className='form-error'>{data.error?.duration}</p>}
            <br />
            <label htmlFor='imageUrl'>Recipe Image:</label>
            <input type="file" id='imageUrl' name='recipeImage' accept="image/*"/>
            {data.error?.recipeImage && <p className='form-error'>{data.error?.recipeImage}</p>}
            <br />
            <button type='submit' disabled={isPending}>{isPending ? 'submitting...': 'Edit'}</button>

            {isPending && <p>Submitting your recipe...</p>}
            

        </form>
        </div>
      </div>
    </div>
  )
}