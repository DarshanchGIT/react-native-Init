export interface ApiResponse {
    count: number
    next: string
    previous: string | null,
    results: Pokemon[]
}

export interface Pokemon {
    name: string,
    url: string
}

export interface PokemonDetail {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_default: string;
        back_default: string;
        other: {
            dream_world: {
                front_default: string;
            };
            "official-artwork": {
                front_default: string;
            };
        };
    };
    types: {
        slot: number;
        type: {
            name: string;
            url: string;
        };
    }[];
    abilities: {
        ability: {
            name: string;
            url: string;
        };
        is_hidden: boolean;
        slot: number;
    }[];
    stats: {
        base_stat: number;
        stat: {
            name: string;
            url: string;
        };
    }[];
}