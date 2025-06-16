import Image from 'next/image'



type TeamMember = {
  name: string
  roles: string[]
  email: string
  image: string
}
//React gets angry if you don't use the image feild
//It won't work properly
const team: TeamMember[] = [
  {
    name: 'Stella Parker',
    roles: ['Team Lead', 'Backend Lead', 'GitHub Master'],
    email: 'sparker11@sfsu.edu',
    image: '/team/boiler_plate_image.png',
  },
   {
    name: 'El Julianna Embalzado',
    roles: ['Software Architect'],
    email: 'eembalzado@mail.sfsu.edu',
    image: '/team/EL.JPG',
   },
  {
    name: 'Nathaniel Moreno',
    roles: ['Database Administrator'],
    email: 'nmoreno@sfsu.edu',
    image: '/team/boiler_plate_image.png',
    },
  {
    name: 'Juan Ramirez',
    roles: ['Frontend lead'],
    email: 'jramirez9@sfsu.edu',
    image: '/team/photo.png',
  },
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
    <main className="bg-[#FAF5EE] min-h-screen p-8">
      {/* Team Section */}
      <section className="max-w-5xl p-12 mx-auto rounded-lg shadow-lg">
        <h1 className="text-3xl font-serif font-semibold mb-6 text-center text-[#5C3A21]">
          Meet the Team
        </h1>
        <p className="max-w-xl mx-auto text-center text-base leading-relaxed mb-12 font-sans text-[#5C3A21]">
          We're a passionate group committed to building a platform that connects parking space owners with drivers, making city parking easier and more accessible.
        </p>

        <div className="grid grid-cols-1 gap-12">
          {team.map(({ name, roles, email, image }) => (
            <div
              key={email}
              className="flex flex-col items-center p-8 text-center bg-white shadow-md rounded-xl transition-transform transform hover:scale-105 hover:shadow-xl"
            >
              <div className="relative w-36 h-36 mb-6 rounded-full overflow-hidden border-4 border-[#D4AA6F] transition-transform transform hover:scale-110">
                <Image
                  src={image}
                  alt={name}
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>
              <h2 className="text-xl font-serif font-semibold mb-1 text-[#5C3A21]">{name}</h2>
              <p className="text-[#B68B56] mb-3 font-sans">{roles.join(", ")}</p>
              <a
                href={`mailto:${email}`}
                className="text-[#8B4F23] underline hover:text-[#A56E3C] transition-colors"
              >
                {email}
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
