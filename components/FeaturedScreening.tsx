
type FeaturedScreeningType ={
  image: string;
  title: string;
  rate: number;
  genre: number[];
  description: string
}

export const FeaturedScreening = ({image, title, rate, genre, description}:FeaturedScreeningType) => {
  return (
    <div>
      {title}
    </div>
  )
}
