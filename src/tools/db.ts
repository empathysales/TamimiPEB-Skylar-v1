import { z } from "zod";
import { tool } from "@langchain/core/tools";

type Property = {
    id: string;
    title: string;
    location: string;
    price: number;
    bedrooms: number;
    bathrooms: number;
    status: "available" | "sold" | "reserved";
    description: string;
};

const PROPERTIES: Property[] = [
    {
        id: "p1", title: "Modern 2BR Apartment", location: "Dubai Marina", price: 2200000,
        bedrooms: 2, bathrooms: 2, status: "available",
        description: "Sea view, high floor, balcony."
    },
    {
        id: "p2", title: "Family Villa 4BR", location: "Arabian Ranches", price: 5300000,
        bedrooms: 4, bathrooms: 4, status: "available",
        description: "Garden, pool, near school."
    },
    {
        id: "p3", title: "Office Shell & Core", location: "Business Bay", price: 1800000,
        bedrooms: 0, bathrooms: 1, status: "available",
        description: "Ideal for PEB clients; customizable layout."
    }
];

export const searchPropertiesTool = tool(
    async ({ location, minPrice, maxPrice, minBeds }) => {
        const results = PROPERTIES.filter((p) => {
            const okLoc = location ? p.location.toLowerCase().includes(location.toLowerCase()) : true;
            const okMin = minPrice ? p.price >= minPrice : true;
            const okMax = maxPrice ? p.price <= maxPrice : true;
            const okBeds = minBeds ? p.bedrooms >= minBeds : true;
            return okLoc && okMin && okMax && okBeds && p.status === "available";
        });
        return JSON.stringify({ results }, null, 2);
    },
    {
        name: "search_properties",
        description:
            "Search available properties by location/price/bedrooms for Tamimi PEB clients.",
        schema: z.object({
            location: z.string().optional(),
            minPrice: z.number().optional(),
            maxPrice: z.number().optional(),
            minBeds: z.number().int().optional()
        })
    }
);

export const getPropertyByIdTool = tool(
    async ({ id }) => {
        const p = PROPERTIES.find((x) => x.id === id);
        if (!p) return `No property with id ${id}`;
        return JSON.stringify(p, null, 2);
    },
    {
        name: "get_property_by_id",
        description: "Fetch a single property by its id.",
        schema: z.object({ id: z.string() })
    }
);
