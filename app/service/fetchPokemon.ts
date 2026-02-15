import { api } from "../api/api";
import { ApiResponse, Pokemon, PokemonDetail } from "../types/pokemon";

export const getPokemons = async (): Promise<PokemonDetail[]> => {
    const res = await api.get<ApiResponse>("/pokemon", {
        params: {
            limit: 50
        },
    });
    
    const detailedPokemons = await Promise.all(
        res.results.map(async (pokemon: Pokemon) => {
            const id = pokemon.url.split('/').filter(Boolean).pop();
            return await api.get<PokemonDetail>(`/pokemon/${id}`);
        })
    );
    
    return detailedPokemons;
};

export const getSinglePokemon = async (id: number): Promise<PokemonDetail> => {
    return await api.get<PokemonDetail>(`/pokemon/${id}`);
};