import React from 'react'
import Navbar from './Navbar'
import { useLocation } from 'react-router-dom'
const AboutUs = () => {
  const location = useLocation()

  return (
    <>
      {location?.pathname !== "/" && <Navbar />}
      <div className='row py-2'>
        <p className='fs-3 text-center'><b>About</b><b className='text-mycolor'>Us</b></p>
        <div className='col-sm-10 mx-auto'>
          <div className='row py-3'>
            <div className='col-sm-6 pt-3'>
              <p className='text-start'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis,kfjvlrdkfld nvkdjflde nfkdfkedje nckdjfclekd nvkdfcldkm porro.</p>
              <p className='text-start'>Lorem ipsum dolor sit amet consectetur adipisicing elit. fhkdjfoe fhikejfei fcidjfoesd fedfjiejd fidjfowdkpq fjehdfiuwefio3wu ebdwehdiwueiwusMolestias, fugit.</p>
            </div>
            <div className='col-sm-6'>

              <iframe width="560" height="315" src="https://www.youtube.com/embed/63LLdfW_ELM?si=MO5FnLawoP_R-LHi" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>



          </div>
          <div className='row'>
            <div className='col-sm-4'>
              <img src="/newsslider.jpg" className='img-thumbnail aboutimg w-100 border border-0 shadow-lg' alt="" />
            </div>
            <div className='col-sm-8 pt-2'>
              <p className='text-start'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis consectetur officia amet, ea pariatur distinctio dignissimos sit mollitia. Saepe, ullam. Voluptates deleniti obcaecati soluta quas, commodi vitae dignissimos minus expedita.</p>
            </div>
            <div className='row'>
              <p className='text-start'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate officiis ad illo iusto, optio vitae consectetur modi explicabo culpa. Illo beatae maxime dolores at, repudiandae ex praesentium. Voluptates odit ad nesciunt aut, eligendi unde, ex id ipsum provident culpa impedit?</p>
            </div>
          </div>
          <hr />
          <div className='row py-3'>
            <p className='fs-3 text-center'><b>Our vision</b><b className='text-mycolor'> &Mission</b></p>
            <div className='col-sm-12'>
              <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus libero unde laboriosam, sequi eius magnam mollitia praesentium atque inventore quos. Exercitationem, quidem odio similique voluptate voluptatum enim dolores fugit impedit unde animi, vitae in velit possimus ad qui earum rem maiores eaque nam necessitatibus a, quia illum commodi? Tempore, distinctio!</p>
            </div>
          </div>

        </div>

      </div>
    </>

  )
}

export default AboutUs
