import Image from 'next/image'
import React from 'react'
import profileCharacter from "../../../public/character.png"

const AboutCoverSection = () => {
  return (
    <section className='w-full md:h-[75vh] border-b-2 border-solid border-dark dark:border-light flex flex-col md:flex-row items-center justify-center text-dark dark:text-light'>
        <div className='w-full md:w-1/2 h-full border-r-2 border-solid border-dark dark:border-light flex justify-center'> 
            <Image src={profileCharacter} alt="Duyệt" 
            className='w-4/5  xs:w-3/4 md:w-full h-full object-contain object-center'
            priority
            sizes="(max-width: 768px) 100vw,(max-width: 1180px) 50vw, 50vw"
            />
        </div>

        <div className='w-full md:w-1/2 flex flex-col text-left items-start justify-center px-5 xs:p-10 pb-10 lg:px-16'>
            <h2 className='font-bold capitalize text-4xl xs:text-5xl sxl:text-6xl  text-center lg:text-left'>
            Mơ lớn, làm việc chăm chỉ, đạt được nhiều hơn!
            </h2>
            <p className='font-medium capitalize mt-4 text-base'>
            Câu nói này thúc đẩy công việc của tôi như một lập trình viên đam mê. Tôi kết hợp công nghệ sáng tạo với thiết kế vượt thời gian để tạo ra những trải nghiệm kỹ thuật số hấp dẫn. Được truyền cảm hứng từ thiên nhiên và văn học, tôi là một người học hỏi không ngừng, chấp nhận thách thức. Với mỗi dự án, tôi mong muốn để lại ấn tượng lâu dài—từng pixel một.
            </p>
        </div>
    </section>
  )
}

export default AboutCoverSection