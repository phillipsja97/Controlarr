import { ItemGroup } from '@/components/ui/items/item';
import { MediaItem } from '../../components/mediaItem';
import { useLoaderData } from 'react-router';
import { type Movie } from '../../data/types';


export default function RadarrMovies() {
    const { movies } = useLoaderData();

    return (
    <div className="flex w-full h-dvh flex-col gap-6 overflow-y-scroll">
      <ItemGroup className="grid grid-cols-4 h-auto gap-4">
        {
            movies.length > 0
            ? movies.map((movie: Movie) => {
                return <MediaItem movie={movie} key={movie.id}/>
            })
            : <h1>None</h1>    
        }
        </ItemGroup>
    </div>
    )
}