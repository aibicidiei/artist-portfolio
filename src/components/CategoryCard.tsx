import { Link } from "react-router-dom"


type CategoryCardProps = {
  title: string
  description: string
  image: string
  link: string
}


function CategoryCard({
  title,
  description,
  image,
  link
}: CategoryCardProps) {

  return (
    <Link 
      to={link}
      className="block"
    >

      <div
        className="
          w-80
          rounded-3xl
          bg-white
          border
          border-pink-100
          shadow-md
          overflow-hidden
          cursor-pointer
          hover:scale-105
          transition
        "
      >

        <img
          src={image}
          alt={title}
          className="
            w-full
            h-40
            object-cover
          "
        />


        <div
          className="
            p-6
            text-center
          "
        >

          <h2
            className="
              text-3xl
              font-bold
              text-pink-900
            "
          >
            {title}
          </h2>


          <p
            className="
              mt-3
              text-pink-700
            "
          >
            {description}
          </p>

        </div>


      </div>

    </Link>
  )
}


export default CategoryCard