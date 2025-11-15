import { type Movie } from '../data/types';
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/items/item";
import { Badge } from './ui/badge/badge';
import { BadgeCheckIcon, BadgeXIcon } from 'lucide-react';
import { Link } from 'react-router';

interface MediaItemProps {
    movie: Movie;
}

// export function MediaItem() {
export const MediaItem: React.FC<MediaItemProps> = (movie: MediaItemProps) => {
  const movieObj = movie.movie;
  const isMonitored = movieObj.monitored ? "bg-green-400 text-black dark:bg-green-400" : "bg-red-400 text-black dark:bg-red-400";
  const isAvailable = movieObj.isAvailable ? "bg-green-400 text-black dark:bg-green-400" : "bg-red-400 text-black dark:bg-red-400";
  return (
    <Item key={movieObj.id} variant="outline">
      <Link to={`${movieObj.id.toString()}`}>
      <ItemHeader>
          <img
              src={movieObj.images[0].remoteUrl}
              alt={movieObj.title}
              width={128}
              height={128}
              className="aspect-square w-full rounded-sm object-scale-down"
          />
      </ItemHeader>
      <ItemContent>
        <ItemTitle>{movieObj.title}</ItemTitle>
        <ItemDescription>{movieObj.year}</ItemDescription>
        <ItemFooter>
            <Badge
              variant="secondary"
              className={isMonitored}
            >
              {movieObj.monitored ? <BadgeCheckIcon /> : <BadgeXIcon /> }
              {movieObj.monitored ? "Monitored" : "Unmonitored"}
            </Badge>
            <Badge
              variant="secondary"
              className={isAvailable}
            >
              {movieObj.isAvailable ? <BadgeCheckIcon /> : <BadgeXIcon /> }
              {movieObj.isAvailable ? "Available" : "Unavailable"}
            </Badge>
        </ItemFooter>
      </ItemContent>
     </Link>
    </Item>
  )
}
