import CategoryCard from "../components/CategoryCard"

import artworkImage from "../assets/artwork/artwork-cover.jpg"
import propsImage from "../assets/props/props-cover.jpg"
import avatar from "../assets/avatar.jpg"

import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaPhone
} from "react-icons/fa"



function Home() {

  return (

    <main
      className="
        min-h-screen
        bg-pink-50
        pt-20
        pb-20
      "
    >


      {/* INTRO SECTION */}

      <section
        className="
          max-w-3xl
          mx-auto
          text-center
        "
      >


        {/* Avatar */}

        <img
          src={avatar}
          alt="Momo Ya"
          className="
            w-40
            h-40
            mx-auto
            rounded-full
            object-cover
            border-4
            border-pink-200
            shadow-md
          "
        />



        {/* Description */}

        <div
          className="
            mt-10
            text-left
            text-lg
            leading-8
            text-pink-700
          "
        >

          <p>
            Xin chào,
          </p>


          <p className="mt-4">
            Mình là Momo Ya. Mình là một Artist & Illustrator
            đến từ Việt Nam.
          </p>


          <p className="mt-4">
            Hiện tại, mình hoạt động tự do với vai trò Freelancer,
            tập trung phát triển các sản phẩm sáng tạo trong hai
            lĩnh vực chính:
          </p>


        </div>


      </section>





      {/* CATEGORY CARDS */}


      <section
        className="
          mt-16
          flex
          justify-center
          gap-10
          flex-wrap
        "
      >


        <CategoryCard

          title="Artwork"

          description="
          Digital art, illustration & fan merch design
          "

          image={artworkImage}

          link="/artwork"

        />



        <CategoryCard

          title="Custom Props"

          description="
          Cosplay props, accessories & custom footwear
          "

          image={propsImage}

          link="/props"

        />


      </section>





      {/* CONTACT SECTION */}

      <section
        className="
          mt-24
          max-w-3xl
          mx-auto
          text-left
        "
      >


        <h2
          className="
            text-3xl
            font-bold
            text-pink-900
          "
        >
          Contact
        </h2>



        <p
          className="
            mt-4
            text-pink-700
          "
        >
          Bạn có thể liên hệ với mình thông qua:
        </p>





        <div
          className="
            mt-8
            flex
            flex-col
            gap-5
          "
        >


          {/* Facebook */}

          <a
            href="https://www.facebook.com/moshi.moshi.momoo"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              items-center
              gap-4
              text-pink-600
              hover:text-pink-900
              transition
            "
          >

            <FaFacebook
              className="text-2xl"
            />

            <span>
              Momo Ya
            </span>

          </a>





          {/* Instagram */}

          <a
            href="https://www.instagram.com/momoya_mj/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              items-center
              gap-4
              text-pink-600
              hover:text-pink-900
              transition
            "
          >

            <FaInstagram
              className="text-2xl"
            />

            <span>
              momoya_mj
            </span>

          </a>





          {/* TikTok */}

          <a
            href="https://www.tiktok.com/@mj_momoya"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              items-center
              gap-4
              text-pink-600
              hover:text-pink-900
              transition
            "
          >

            <FaTiktok
              className="text-2xl"
            />

            <span>
              mj_momoya
            </span>

          </a>





          {/* Phone */}

          <a
            href="tel:+84123456789"
            className="
              flex
              items-center
              gap-4
              text-pink-600
              hover:text-pink-900
              transition
            "
          >

            <FaPhone
              className="text-xl"
            />

            <span>
              0123 456 789
            </span>

          </a>



        </div>


      </section>




    </main>

  )

}


export default Home