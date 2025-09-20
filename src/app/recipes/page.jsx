import React from "react";
import { getRecipes } from "@/library/api-call";
import RecipeCard from "@/components/RecipeCard";

export default async function page() {
    const recipes = await getRecipes()
    return (
        <div className="w-full p-8">
            <h1 className="text-3xl font-bold mb-4">Recipes</h1>
            <div className="grid grid-cols-4 gap-8">
                {
                    recipes.map((recipes) => (
                        <RecipeCard key={recipes.id} name={recipes.name} image={recipes.image} prepTimeMinutes={recipes.prepTimeMinutes} cookTimeMinutes={recipes.cookTimeMinutes} />
                    ))
                }
            </div>

        </div>
    )
}