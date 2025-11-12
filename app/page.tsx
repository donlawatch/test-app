import { PokemonInfo } from "@/features/pokemon/components/pokemon-info"
import { pokemonOptions } from "@/features/pokemon/query-options/pokemon-options"
import { getQueryClient } from "@/lib/get-query-client"
import { dehydrate, HydrationBoundary } from "@tanstack/react-query"

export default function Home() {
  const queryClient = getQueryClient()

  void queryClient.prefetchQuery(pokemonOptions)
  return (
    <>
      <h1>Pokemon Info</h1>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PokemonInfo />
      </HydrationBoundary>
    </>
  )
}
