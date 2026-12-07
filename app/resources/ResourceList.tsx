"use client";

import { resources } from 'app/resources/resources';

export default function ResourceList() {
    return (
        <div className="flex flex-col gap-3">
            {resources.map((resource) => (
                <a key={resource.url} href={resource.url} target="_blank" rel="noopener noreferrer" className="block border rounded-lg p-4 transition-colors hover:border-neutral-500">
                    <div className="flex items-center justify-between">
                        <h2 className="font-semibold text-base">{resource.name}</h2>
                        <span className="text-neutral-500">↗</span>
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">{resource.description}</p>
                    <p className="text-xs text-neutral-500 mt-2">{new URL(resource.url).hostname}</p>
                </a>
            ))}
        </div>
    )
}

