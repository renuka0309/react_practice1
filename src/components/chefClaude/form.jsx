import React from "react"
export default function Form() {
  const [ingredients, setIngredients] = React.useState(["maggi", "veggies", "water"])

  const [recipeShown, setRecipeShown] = React.useState(false)

  function toggleRecipeShown() {
    setRecipeShown(prevShown => !prevShown)
  }

  const ingredientsListItems = ingredients.map((ingredient) => {
    return <li key={ingredient}>{ingredient}</li>
  })

  function handleSubmit(formData) {
    const newIngridient = formData.get("ingredient")
    setIngredients(prevIngridient => [...prevIngridient, newIngridient])
  }


  return (
    <>
      <main>
        <form action={handleSubmit} className="add-ingrident-form">
          <input
            type="text"
            placeholder="e.g. oregano"
            aria-label="Add ingredient"
            name="ingredient"
          />
          <button>Add ingredient</button>
        </form>
        {ingredients.length > 0 && <section>
          <h2>Ingridients on hand:</h2>
          <ul>{ingredientsListItems}</ul>
          {ingredients.length > 2 && <div className="get-recipe-container">
            <div>
              <h3>Ready for recipe?</h3>
              <p>Generate a recipe from your list of ingredients.</p>
            </div>
            <button onClick={toggleRecipeShown}>Get a recipe</button>
          </div>}
        </section>}

        {recipeShown && <section>
          <h2>Maggi Vegetable Delight</h2>

          <h3>Ingredients</h3>
          <ul>
            <li>1 packet Maggi noodles</li>
            <li>2 cups water</li>
            <li>1 carrot, chopped</li>
            <li>1/2 cup peas</li>
            <li>1 small onion, chopped</li>
            <li>1 small capsicum, chopped</li>
            <li>1 Maggi tastemaker sachet</li>
          </ul>

          <h3>Instructions</h3>
          <ol>
            <li>Bring 2 cups of water to a boil in a pan.</li>
            <li>Add the chopped vegetables and cook for 3–4 minutes.</li>
            <li>Add the Maggi noodles and tastemaker.</li>
            <li>Stir well and cook for 2–3 minutes.</li>
            <li>Continue stirring until the noodles are soft and most of the water is absorbed.</li>
            <li>Serve hot and enjoy your vegetable Maggi.</li>
          </ol>
        </section>}
      </main>
    </>
  )
}