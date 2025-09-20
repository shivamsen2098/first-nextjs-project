import React from "react";
import Image from "next/image";
import Link from "next/link";
export default function RecipeCard({ name, image, prepTimeMinutes, cookTimeMinutes, id }) {
  return (
    <div className="max-w-sm bg-white rounded-lg shadow-md overflow-hidden">
      {/* Recipe Image */}
      <div className="w-full h-48 relative">
        <Link href={`/recipe/${id}`}>
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover rounded-t-lg"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </Link>

      </div>


      {/* Content */}
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
        <div className="text-sm text-gray-600">
          <p>Prep Time: <span className="font-medium">{prepTimeMinutes}</span></p>
          <p>Cook Time: <span className="font-medium">{cookTimeMinutes}</span></p>
        </div>
      </div>
    </div>
  );
}
