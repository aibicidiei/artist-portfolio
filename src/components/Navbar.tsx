import { Link } from "react-router-dom"



function Navbar() {

  return (
    <nav
      className="
        w-full
        flex
        justify-between
        items-center
        px-10
        py-4
        bg-pink-100
        border-b
        border-pink-200
      "
    >

      <Link
        to="/"
        className="
          text-3xl
          font-bold
          text-pink-900
        "
      >
        MoMo Ya
      </Link>


      <div
        className="
          flex
          gap-10
          text-lg
        "
      >

        <Link
          to="/"
          className="
            text-pink-800
            hover:text-pink-500
          "
        >
          Home
        </Link>


        <Link
  to="/artwork"
  className="
    text-pink-800
    hover:text-pink-500
  "
>
  Artwork
</Link>


<Link
  to="/props"
  className="
    text-pink-800
    hover:text-pink-500
  "
>
  Props
</Link>

      </div>

    </nav>
  )
}


export default Navbar