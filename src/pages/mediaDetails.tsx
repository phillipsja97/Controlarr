// import GetMovieDetails from '@/data/radarr';
// import { useEffect } from 'react';
import { GetMovieDetails } from '@/data/radarr';
import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { type Movie } from '../data/types';

export default function MediaDetails() {
    const params = useParams();
    // const [id, setId] = useState<string | undefined>("");
    const [loading, setLoading] = useState<boolean>(true)
    const [media, setMedia] = useState<Movie>()

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const result = await GetMovieDetails(params.id!.toString());
      console.log(result);
      setMedia(result);
    } catch (err: unknown) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [params.id]);

    useEffect(() => {
        fetchData();
    },[fetchData])

    return (
        <div>
        {
            loading
            ? <h1>Loading</h1>
            : <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
                {media?.title}
              </h1>
        }
        </div>
    )
}