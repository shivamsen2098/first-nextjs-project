import React from "react";
import Image from "next/image";
import { getRecipeById } from "@/library/api-call";

export default async function Page({ params }) {
  const { recipe_id } = params;
  const data = await getRecipeById(recipe_id);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Recipe Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{data.name}</h1>

      {/* Image */}
      <div className="w-full h-64 relative mb-6 rounded-lg overflow-hidden">
        <Image
          src={data.image}
          alt={data.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-sm text-gray-700">
        <div><strong>Prep Time:</strong> {data.prepTimeMinutes} mins</div>
        <div><strong>Cook Time:</strong> {data.cookTimeMinutes} mins</div>
        <div><strong>Calories:</strong> {data.caloriesPerServing}</div>
        <div><strong>Servings:</strong> {data.servings}</div>
        <div><strong>Difficulty:</strong> {data.difficulty}</div>
        <div><strong>Cuisine:</strong> {data.cuisine}</div>
        <div><strong>Rating:</strong> {data.rating} ⭐</div>
        <div><strong>Reviews:</strong> {data.reviewCount}</div>
      </div>

      {/* Ingredients */}
      {/* <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
        <ul className="list-disc list-inside text-gray-800">
          {data.ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div> */}

      {/* Instructions */}
      {/* <div>
        <h2 className="text-xl font-semibold mb-2">Instructions</h2>
        <ol className="list-decimal list-inside text-gray-800 space-y-1">
          {data.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div> */}
    </div>
  );
}
