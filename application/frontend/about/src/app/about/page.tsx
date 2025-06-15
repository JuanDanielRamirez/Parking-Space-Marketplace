import Image from 'next/image'



type TeamMember = {
  name: string
  roles: string[]
  email: string
  image: string
}

const team: TeamMember[] = [
  {
    name: 'Stella Parker',
    roles: ['Team Lead', 'Backend Lead', 'GitHub Master'],
    email: 'sparker11@sfsu.edu',
    image: '/team/boiler_plate_image.png',
  },
<<<<<<< HEAD
   {
    name: 'El Julianna Embalzado',
    roles: ['Software Architect'],
    email: 'eembalzado@mail.sfsu.edu',
    image: '/team/EL.JPG',
   },
=======
  {
    name: 'Nathaniel Moreno',
    roles: ['Database Administrator'],
    email: 'nmoreno@sfsu.edu',
    image: 'GET AN IMAGE',
    },
>>>>>>> 83dc6f61d941f5d952c4199779044c148fefebef
  // {
  //   name: 'human',
  //   roles: ['job'],
  //   email: 'email',
  //   image: 'GET AN IMAGE',
  // },
  //   {
  //   name: 'human',
  //   roles: ['job'],
  //   email: 'email',
  //   image: 'GET AN IMAGE',
  // },
  //   {
  //   name: 'human',
  //   roles: ['job'],
  //   email: 'email',
  //   image: 'GET AN IMAGE',
  // },
  
]

export default function About() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16 bg-[#F9F4EF] text-[#3C2A21]">
      <section className="mb-16 text-center">
        <h1 className="text-4xl font-semibold mb-4">Meet the Team</h1>
        <p className="max-w-2xl mx-auto text-lg leading-relaxed">
          We’re a passionate group committed to building a platform that connects parking space owners with drivers, making city parking easier and more accessible.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
        {team.map(({ name, roles, email, image }) => (
          <div key={email} className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center">
            <div className="relative w-36 h-36 mb-6 rounded-full overflow-hidden border-4 border-[#E88F3E]">
              <Image
                src={image}
                alt={name}
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>
            <h2 className="text-2xl font-semibold mb-2">{name}</h2>
            <p className="text-[#E88F3E] mb-3">
              {roles.join(', ')}
            </p>
            <a href={`mailto:${email}`} className="text-[#3C2A21] underline hover:text-[#E88F3E]">
              {email}
            </a>
          </div>
        ))}
      </section>
    </main>
  )
}

