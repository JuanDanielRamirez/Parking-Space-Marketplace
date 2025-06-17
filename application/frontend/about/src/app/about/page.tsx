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
    bio: '?'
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
    bio: 'My name is Fatma. I grew up in San Diego county but my parents immigrated from Iraq a few years before I was born.
      I have two sisters and one brother. I enjoy cooking, spending time outdoors, and going on walks. I love animals.'
  }
]

export default function About() {
  return (
    <div className="bg-white">
     
      
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
            We're a passionate group committed to building a platform that connects parking space owners with drivers, 
            making city parking easier and more accessible.
            </p>
          </div>
        </div>
      </section>

      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're a passionate group of engineers and designers committed to solving 
              real urban challenges through innovative technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map(({ name, roles, email, image, bio }) => (
              <div
                key={email}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:border-gray-200"
              >
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      className="rounded-full object-cover"
                      priority
                    />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{roles.join(", ")}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{bio}</p>
                  
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center text-gray-500 hover:text-blue-600 transition-colors text-sm"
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
