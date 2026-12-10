"use client";

import { useState } from "react";
import { resources } from "app/resources/resources";
import { SquareArrowUpRightExit } from "lucide-react";
import { SquareChevronDown } from "lucide-react";

export default function ResourceList() {
    const [category, setCategory] = useState("All");

    const categories = Array.from(
        new Set(resources.map(resource => resource.category))
    );

    const filteredResources = category === "All"
        ? resources
        : resources.filter(resource => resource.category === category);

    return (
        <div className="flex flex-col gap-3">
            <div className="relative">
                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full appearance-none border rounded-lg p-3 pr-10 bg-transparent cursor-pointer"
                >
                    <option value="All">All Categories</option>

                    {categories.map(category => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
                <SquareChevronDown
                    size={18}
                    className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500"
                />
            </div>

            {filteredResources.map(resource => (
                <a
                    key={`${resource.category}-${resource.url}`}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block border rounded-lg p-4 transition-colors hover:border-neutral-500"
                >
                    <div className="flex items-center justify-between">
                        <h2 className="font-semibold text-base">
                            {resource.name}
                        </h2>
                        <span className="text-neutral-500"><SquareArrowUpRightExit size={18}/></span>
                    </div>

                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                        {resource.description}
                    </p>

                    <p className="text-xs text-neutral-500 mt-2">
                        {new URL(resource.url).hostname}
                    </p>
                </a>
            ))}
        </div>
    );
}