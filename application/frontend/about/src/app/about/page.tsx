import Image from 'next/image'

type TeamMember = {
  name: string
  roles: string[]
  email: string
  image: string
  bio: string
}

const team: TeamMember[] = [
  {
    name: 'Stella Parker',
    roles: ['Team Lead', 'Backend Lead', 'GitHub Master'],
    email: 'sparker11@sfsu.edu',
    image: '/team/boiler_plate_image.png',
    bio: 'CS Undergraduate at SFSU'
  },
  {
    name: 'El Julianna Embalzado',
    roles: ['Software Architect'],
    email: 'eembalzado@mail.sfsu.edu',
    image: '/team/EL.JPG',
    bio: '?'
  },
  {
    name: 'Nathaniel Moreno',
    roles: ['Database Administrator'],
    email: 'nmoreno@sfsu.edu',
    image: '/team/boiler_plate_image.png',
    bio: '?'
  },
  {
    name: 'Krishna Shenoy',
    roles: ['Technical Writer'],
    email: '920875953@sfsu.edu',
    image: '/team/boiler_plate_image.png',
    bio: '?'
  },
  {
    name: 'Juan Daniel Ramirez',
    roles: ['Frontend Lead '],
    email: 'jramirez9@sfsu.edu',
    image: '/team/boiler_plate_image.png',
    bio: ''
  },
  {
    name: 'Fatma Almosawi',
    roles: ['Scrum Master '],
    email: 'falmosawi@sfsu.edu',
    image: '/team/boiler_plate_image.png',
    bio: '?'
  }
]

export default function About() {
  return (
    <div className="bg-white">
     
      
      <section className="py-20 bg-gray-50">
        <div className="px-6 mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6 text-3xl font-bold text-gray-900">Our Mission</h2>
            <p className="text-lg leading-relaxed text-gray-600">
            We are committed to building a platform that connects parking space owners with drivers, 
            making city parking easier and more accessible.
            </p>
          </div>
        </div>
      </section>

      
      <section className="py-20">
        <div className="px-6 mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">Meet Our Team</h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-600">
              We're a passionate group of engineers and designers committed to solving 
              real urban challenges through innovative technology.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {team.map(({ name, roles, email, image, bio }) => (
              <div
                key={email}
                className="p-8 transition-all duration-300 bg-white border border-gray-100 shadow-sm rounded-2xl hover:shadow-lg hover:border-gray-200"
              >
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      className="object-cover rounded-full"
                      priority
                    />
                  </div>
                  
                  <h3 className="mb-2 text-xl font-semibold text-gray-900">{name}</h3>
                  <p className="mb-3 font-medium text-blue-600">{roles.join(", ")}</p>
                  <p className="mb-4 text-sm leading-relaxed text-gray-600">{bio}</p>
                  
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-blue-600"
                  >
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                    </svg>
                    Contact
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      

    </div>
  );
}
