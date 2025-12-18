async function getChefBirthday(id) {
  try {
    const recipeRes = await fetch(`https://dummyjson.com/recipes/${id}`);
    const recipe = await recipeRes.json();
    const userRes = await fetch(`https://dummyjson.com/users/${recipe.userId}`);
    const user = await userRes.json();
    return user.birthDate;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
