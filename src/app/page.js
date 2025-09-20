import { getRecipes } from "@/library/api-call";
import Image from "next/image";
import RecipeCard from "@/components/RecipeCard";
import Slider from "@/components/Slider";

export default async function Home() {

  const recipes =  await getRecipes()
  // console.log(recipes);

  const topRecipes = recipes.slice(0,4)
  const featureRecipes = recipes.slice(4,8)
  const trendingRecipes = recipes.slice(8,12)
  // console.log(topRecipes, featureRecipes, trendingRecipes);
  const imageSlider = recipes.slice(13, 20)
  
  
  return (
    <div className="px-4 py-10 max-w-7xl mx-auto space-y-16">

      {/* 1. Top Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div>
          <h1 className="text-4xl font-bold mb-4">Welcome to Recipe World</h1>
          <p className="text-gray-600 mb-6">
            Discover the most delicious recipes and cooking tips from around the world.
          </p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
            Explore Recipes
          </button>
        </div>

        {/* Right Image */}
        <div>
          {/* <img
            src="https://via.placeholder.com/500x300"
            alt="Top Recipe"
            className="w-full rounded-lg shadow-md"
          /> */}
          <Slider data={imageSlider} />
        </div>
      </section>

      {/* 2. Top Recipes */}
      <section>
        <h2 className="text-3xl font-semibold mb-6">Top Recipes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {
            topRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} id={recipe.id} name={recipe.name} image={recipe.image} prepTimeMinutes={recipe.prepTimeMinutes} cookTimeMinutes={recipe.cookTimeMinutes} />
            ))
          }

        </div>
      </section>

      {/* 3. Featured Recipes */}
      <section>
        <h2 className="text-3xl font-semibold mb-6">Featured Recipes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {
            featureRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} id={recipe.id} name={recipe.name} image={recipe.image} prepTimeMinutes={recipe.prepTimeMinutes} cookTimeMinutes={recipe.cookTimeMinutes} />
            ))
          }
        </div>
      </section>

      {/* 4. Trending Recipes */}
      <section>
        <h2 className="text-3xl font-semibold mb-6">Trending Recipes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {
            trendingRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} id={recipe.id} name={recipe.name} image={recipe.image} prepTimeMinutes={recipe.prepTimeMinutes} cookTimeMinutes={recipe.cookTimeMinutes} />
            ))
          }

        </div>
      </section>
    </div>
  );
}
