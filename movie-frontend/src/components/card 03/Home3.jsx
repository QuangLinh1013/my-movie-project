import Card03 from "./Card03"
import { useState } from "react"
import AllMoviesModal from "./AllMoviesModal3.jsx"
import { ChevronRight } from "lucide-react"


const movie1 = 
{
  title: "Avatar: The Way of Water",
  year: "2022",
  duration: "3h12",
  synopsis: " Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na'vi race to protect their home.",
  image: "/images/Home3/avatar2.jpg",
  rating: "4.9",
}
const movie2 = 
{
  title: "Spider-Man: No Way Home",
  year: "2021",
  duration: "2h18",
  synopsis: "Spider-Man: No Way Home is a 2021 American superhero film based on the Marvel Comics character Peter Parker, co-produced by Columbia Pictures and Marvel Studios, and distributed by Sony Pictures Releasing.",
  image: "/images/Home3/spiderman3.jpg",
  rating: "4.5",
}
const movie3 = 
{
  title: "The Titanic",
  year: "1997",
  duration: "3h14",
  synopsis: "The Titanic was a famous ocean liner belonging to the White Star Line, which sank on 15 April 1912 during its maiden voyage after colliding with an iceberg, resulting in the deaths of over 1,500 people. This event was one of the most serious maritime disasters in peacetime and led to major changes in maritime safety regulations.",
  image: "/images/Home3/titanic.jpg",
  rating: "5",
}
export default function App() {
   const [modalOpen, setModalOpen] = useState(false);
  const movies = [movie1, movie2, movie3];
  return (
    <div className=" w-full py-4 px-20">
      <div className="flex items-center mb-6 group">
    <h2 className="text-2xl -ml-10 font-bold text-white drop-shadow-lg whitespace-nowrap cursor-pointer transition-all duration-300">
      Phim có danh thu cao nhất mọi thời đại
    </h2>
    {/* "Xem tất cả" nằm sát tiêu đề, chỉ hiện khi hover */}
    <button
      onClick={() => setModalOpen(true)}
      className="ml-4 text-blue-300 text-base font-medium flex items-center gap-1 
                opacity-0 group-hover:opacity-100 
                translate-x-2 group-hover:translate-x-0
                transition-all duration-500 ease-in-out"
        >
      <span>Xem tất cả</span>
      <ChevronRight className="w-5 h-5" />
    </button>
  </div>
    <div className="p-1 flex gap-6">
    
      <Card03 movie={movie1} />
      <Card03 movie={movie2} colorBase="yellow"/>
      <Card03 movie={movie3} colorBase="yellow"/>
     <AllMoviesModal
             movies={movies}
             isOpen={modalOpen}
             onClose={() => setModalOpen(false)}
           />
      
    </div>
    </div>
  );
}
