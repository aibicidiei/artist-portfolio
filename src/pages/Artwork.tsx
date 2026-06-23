function Artwork() {

  return (

    <main
      className="
        min-h-screen
        bg-pink-50
        pt-20
        pb-20
      "
    >


      {/* HEADER */}

      <section
        className="
          max-w-6xl
          mx-auto
        "
      >

        <h1
          className="
            text-5xl
            font-bold
            text-pink-900
          "
        >
          Artwork Commission
        </h1>


        <div
          className="
            mt-6
            text-lg
            leading-8
            text-pink-700
          "
        >

          <p>
            Mình nhận commission với hai phong cách chính:
          </p>

          <p>
            Chibi & Normal
          </p>


          <p className="mt-4">
            Ngoài artwork cá nhân, mình cũng nhận thiết kế
            hình ảnh phục vụ fan merch và các dự án collab.
          </p>


        </div>


      </section>





      {/* CHIBI SECTION */}


      <section
        className="
          max-w-6xl
          mx-auto
          mt-16
          grid
          grid-cols-1
          md:grid-cols-3
          gap-10
          items-start
        "
      >


        {/* PRICE */}

        <div
          className="
            bg-white
            rounded-3xl
            border
            border-pink-200
            shadow-md
            p-6
          "
        >

          <h2
            className="
              text-3xl
              font-bold
              text-pink-900
              text-center
            "
          >
            ✦ Chibi Commission
          </h2>



          <div
            className="
              mt-8
              text-pink-700
              leading-10
            "
          >

            <p>
              Headshot:
              <b> 90.000 VNĐ</b>
            </p>


            <p>
              Halfbody:
              <b> 120.000 VNĐ</b>
            </p>


            <p>
              Fullbody:
              <b> 200.000 VNĐ</b>
            </p>


            <hr className="my-4 border-pink-100"/>


            <p>
              + Thêm tai:
              <b> 20.000 VNĐ</b>
            </p>


            <p>
              + Thêm đuôi:
              <b> 20.000 VNĐ</b>
            </p>


            <p>
              + Pet:
              <b> 80.000 VNĐ</b>
            </p>


            <p>
              + Background:
              <b> 100.000 VNĐ+</b>
            </p>


          </div>


        </div>




        {/* SAMPLE */}

        <div
          className="
            md:col-span-2
          "
        >

          <h2
            className="
              text-3xl
              font-bold
              text-pink-900
              mb-6
            "
          >
            Chibi Samples
          </h2>



          <div
            className="
              grid
              grid-cols-2
              md:grid-cols-3
              gap-5
            "
          >

            {/* thêm ảnh sample ở đây */}

            <div className="
              h-52
              bg-white
              rounded-2xl
              border
              border-pink-200
            "/>


            <div className="
              h-52
              bg-white
              rounded-2xl
              border
              border-pink-200
            "/>


            <div className="
              h-52
              bg-white
              rounded-2xl
              border
              border-pink-200
            "/>


          </div>


        </div>


      </section>








      {/* NORMAL SECTION */}


      <section
        className="
          max-w-6xl
          mx-auto
          mt-24
          grid
          grid-cols-1
          md:grid-cols-3
          gap-10
          items-start
        "
      >



        {/* NORMAL PRICE */}


        <div
          className="
            bg-white
            rounded-3xl
            border
            border-pink-200
            shadow-md
            p-6
          "
        >

          <h2
            className="
              text-3xl
              font-bold
              text-pink-900
              text-center
            "
          >
            ✦ Normal Commission
          </h2>


          <p
            className="
              mt-8
              text-pink-700
              leading-8
            "
          >

            Hiện tại mình không nhận commission normal nữa ạ.

          </p>


        </div>





        {/* NORMAL SAMPLE */}


        <div
          className="
            md:col-span-2
          "
        >

          <h2
            className="
              text-3xl
              font-bold
              text-pink-900
              mb-6
            "
          >
            Normal Samples
          </h2>



          <div
            className="
              grid
              grid-cols-2
              md:grid-cols-3
              gap-5
            "
          >


            <div className="
              h-52
              bg-white
              rounded-2xl
              border
              border-pink-200
            "/>


            <div className="
              h-52
              bg-white
              rounded-2xl
              border
              border-pink-200
            "/>


            <div className="
              h-52
              bg-white
              rounded-2xl
              border
              border-pink-200
            "/>


          </div>


        </div>


      </section>








      {/* TOS */}


      <section
        className="
          max-w-6xl
          mx-auto
          mt-24
          bg-white
          rounded-3xl
          border
          border-pink-200
          shadow-md
          p-10
        "
      >

        <h2
          className="
            text-3xl
            font-bold
            text-pink-900
          "
        >
          Terms of Service
        </h2>



        <div
          className="
            mt-6
            text-pink-700
            leading-8
          "
        >

          <p>
            - Sửa không thay đổi so với brief ban đầu:
            Free 3 lần (2 lần sketch, 1 lần lên màu)
          </p>


          <p>
            + Sau đó 20k / 1 lần.
          </p>


          <p>
            - Sửa lệch bố cục chính &gt;30%:
            phụ thu theo % chỉnh sửa.
          </p>


          <p>
            &gt;30%: tính là tác phẩm mới.
          </p>


          <p className="mt-4">
            - Thương mại (Commercial fee) x2.
          </p>


          <p>
            - Cọc 50%, huỷ ngang mất cọc.
          </p>


          <p>
            - Sketch thanh toán 100% sẽ tiến hành lên màu.
          </p>


        </div>


      </section>



    </main>

  )

}


export default Artwork