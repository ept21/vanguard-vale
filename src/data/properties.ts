export type FilterType = "all" | "blue-mind" | "biophilic" | "historical";

export interface Property {
    id: string;
    title: string;
    location: string;
    price: string;
    specs: string;
    tags: FilterType[];
    image: string;
    description: string;
    intel: {
        schools: string[];
        dining: string[];
        connectivity: string[];
    };
    details: {
        sqFt: string;
        bedrooms: number;
        bathrooms: number;
        epc: string;
        councilTax: string;
        tenure: string;
    }
}

export const PROPERTIES: Property[] = [
    {
        id: "mayfair-penthouse",
        title: "The Grosvenor Penthouse",
        location: "Mayfair, London",
        price: "£12,500,000",
        specs: "3 Bed | 3.5 Bath | 2,800 sq ft",
        tags: ["historical"],
        image: "bg-[url('/images/enclave_mayfair_1770563052122.png')] bg-cover bg-center",
        description: "Perched atop one of Mayfair’s most storied buildings, The Grosvenor Penthouse is a masterclass in understated opulence. Reimagined by a Pritzker-prize winning architect, the residence marries the structural integrity of its Georgian heritage with a fluid, contemporary spatial language. Light floods through floor-to-ceiling Crittall windows, illuminating a living space that feels both expansive and intimate. The private terrace offers a rare, verdant sanctuary above the city's pulse, a secret garden in the sky where the only soundtrack is the gentle hum of London at dusk.",
        intel: {
            schools: ["Eaton Square Senior School (0.4 miles)", "Westminster School (1.2 miles)"],
            dining: ["Scott's (2 min walk)", "Sexy Fish (3 min walk)", "Annabel's (Private Club)"],
            connectivity: ["Bond Street Station (Elizabeth Line)", "Green Park (Jubilee Line)"]
        },
        details: {
            sqFt: "2,800",
            bedrooms: 3,
            bathrooms: 3.5,
            epc: "B",
            councilTax: "H",
            tenure: "Leasehold (990 years)"
        }
    },
    {
        id: "cotswold-manor",
        title: "Blackwood Manor",
        location: "Bibury, Cotswolds",
        price: "£8,750,000",
        specs: "8 Bed | 6 Bath | 12 Acres",
        tags: ["biophilic", "historical"],
        image: "bg-[url('/images/enclave_cotswolds_1770563092568.png')] bg-cover bg-center",
        description: "Blackwood Manor stands as a testament to the enduring allure of the English countryside. Dating back to the 17th century, this Grade II listed estate has been meticulously restored to honour its history while embracing modern living standards. The manor is ensconced in 12 acres of ancient woodland and manicured gardens, designed to foster a deep connection with nature—a true 'Blue Mind' retreat. Inside, original limestone fireplaces and exposed beams coexist with a state-of-the-art chef’s kitchen and a wellness wing featuring a hydrotherapy pool.",
        intel: {
            schools: ["Cheltenham Ladies' College (20 min drive)", "Dean Close School"],
            dining: ["The Swan Brasserie", "Barnsley House"],
            connectivity: ["Kemble Station (Direct to Paddington 1hr 10m)"]
        },
        details: {
            sqFt: "8,500",
            bedrooms: 8,
            bathrooms: 6,
            epc: "D",
            councilTax: "H",
            tenure: "Freehold"
        }
    },
    // ... (Other properties requiring data fill, using placeholders for brevity in this file specifically if needed, but I'll add one more for good measure)
    {
        id: "chelsea-townhouse",
        title: "Cadogan Gardens",
        location: "Chelsea, London",
        price: "£15,000,000",
        specs: "5 Bed | 5 Bath | 4,200 sq ft",
        tags: ["historical", "blue-mind"],
        image: "bg-[url('/images/enclave_chelsea_1770563068844.png')] bg-cover bg-center",
        description: "A rare red-brick facade conceals an interior of unexpected volume and light. This 5-story townhouse in Cadogan Gardens has been reimagined as a gallery for living. The lower ground floor features a wellness complex with a lap pool, while the upper floors are dedicated to entertaining and private quarters. The property benefits from direct access to the private gardens, a coveted green lung in the heart of Chelsea.",
        intel: {
            schools: ["Hill House School", "Francis Holland"],
            dining: ["The Ivy Chelsea Garden", "Manicomio"],
            connectivity: ["Sloane Square (District/Circle)"]
        },
        details: {
            sqFt: "4,200",
            bedrooms: 5,
            bathrooms: 5,
            epc: "C",
            councilTax: "H",
            tenure: "Freehold"
        }
    }
];

export function getProperty(slug: string): Property | undefined {
    return PROPERTIES.find((p) => p.id === slug);
}
