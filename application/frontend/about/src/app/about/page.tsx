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
    image: '/team/Team_PIC_NM.png',
    bio: 'I am a student attending SFSU, I am very interested in programming and passionate about the studies of it as well!'
  },
  {
    name: 'Krishna Shenoy',
    roles: ['Technical Writer'],
    email: '920875953@sfsu.edu',
    image: '/team/IMG_0440.jpg',
    bio: 'Krishna Shenoy is a Senior at San Francisco State University majoring in Computer Science'
  },
  {
    name: 'Juan Daniel Ramirez',
    roles: ['Frontend Lead '],
    email: 'jramirez9@sfsu.edu',
    image: '/team/photo.png',
    bio: 'Juan Ramirez is a Senior in San Francisco University, who majors in Computer Science. He also has a minor in Video Game Studies'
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      


      <section className="relative py-24 overflow-hidden">
        

        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-indigo-600/5"></div>
        <div className="absolute w-32 h-32 rounded-full top-20 left-10 bg-blue-400/10 blur-xl animate-float"></div>
        <div className="absolute w-48 h-48 rounded-full bottom-20 right-10 bg-purple-400/10 blur-xl animate-float" style={{animationDelay: '1s'}}></div>
        
        <div className="relative max-w-6xl px-8 mx-auto">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <div className="inline-flex items-center px-4 py-2 mb-8 border rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-200/50">
              <div className="w-2 h-2 mr-3 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-slate-600">Our Purpose</span>
            </div>
            



            <h1 className="mb-8 text-5xl font-bold leading-tight text-transparent md:text-7xl bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text">
              Mission Statement
            </h1>
            



            <p className="text-xl font-light leading-relaxed md:text-2xl text-slate-600">
            We're a passionate group committed to building a platform that connects parking space owners with drivers, 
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
      <section className="relative py-24">
        <div className="px-8 mx-auto max-w-7xl">
          <div className="mb-20 text-center animate-slide-up">
            <div className="inline-flex items-center px-4 py-2 mb-6 border rounded-full bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-emerald-200/50">
              <div className="w-2 h-2 mr-3 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-sm font-medium text-slate-600">Team</span>
            </div>
            


            <h2 className="mb-6 text-4xl font-bold text-transparent md:text-5xl bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text">
              The Creators
            </h2>
            



            <p className="max-w-3xl mx-auto text-lg leading-relaxed text-slate-600">
            We're a passionate group committed to building a platform that connects parking space owners with drivers, 
            making city parking easier and more accessible.
            </p>
          </div>




          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {team.map(({ name, roles, email, image, bio }, index) => (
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
                className="relative group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                



                <div className="absolute transition-all duration-500 opacity-0 -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl blur group-hover:opacity-20"></div>
                
                <div className="relative p-8 transition-all duration-500 border bg-white/80 backdrop-blur-sm rounded-2xl border-slate-200/50 hover:border-slate-300/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 animate-scale-in">
                                     
                   <div className="relative mb-6">
                     <div className="relative mx-auto w-28 h-28">
                      

                      <div className="absolute transition-all duration-500 rounded-full opacity-0 -inset-2 bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 group-hover:opacity-100 animate-spin-slow"></div>
                      
                      
                      <div className="relative w-full h-full overflow-hidden transition-transform duration-500 border-2 border-white rounded-full shadow-lg group-hover:scale-110">
                        <Image
                          src={image}
                          alt={name}
                          fill
                          className={`object-cover ${name === 'Krishna Shenoy' ? 'scale-99' : ''} group-hover:scale-105 transition-transform duration-700`}
                          priority
                        />
                      </div>
                      
                      
                      <div className="absolute flex items-center justify-center w-6 h-6 border-2 border-white rounded-full -bottom-1 -right-1 bg-emerald-400">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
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
                  


                  <div className="space-y-4 text-center">
                    <div>
                      <h3 className="text-xl font-semibold transition-colors duration-300 text-slate-900 group-hover:text-blue-600">
                        {name}
                      </h3>
                      <p className="text-sm font-medium text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                        {roles.join(" • ")}
                      </p>
                    </div>
                    
                    <p className="text-sm leading-relaxed transition-colors duration-300 text-slate-600 group-hover:text-slate-700">
                      {bio}
                    </p>
                    



                    
                    <div className="pt-4">
                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center px-4 py-2 text-sm font-medium transition-all duration-300 border bg-gradient-to-r from-slate-100 to-slate-200 hover:from-blue-50 hover:to-purple-50 border-slate-200 hover:border-blue-200 rounded-xl text-slate-700 hover:text-blue-600 group/btn"
                      >
                        <svg className="w-4 h-4 mr-2 transition-transform duration-300 group-hover/btn:scale-110" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                        </svg>
                        <span className="group-hover/btn:animate-shimmer">Email</span>
                      </a>
                    </div>
                  </div>
                  
                  



                  <div className="absolute w-8 h-8 transition-all duration-500 rounded-full opacity-0 top-4 right-4 bg-gradient-to-br from-blue-400/20 to-purple-400/20 group-hover:opacity-100 group-hover:rotate-45"></div>
                  <div className="absolute w-6 h-6 transition-all duration-700 rounded-full opacity-0 bottom-4 left-4 bg-gradient-to-br from-emerald-400/20 to-blue-400/20 group-hover:opacity-100" style={{transitionDelay: '0.1s'}}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      
      <div className="fixed z-10 bottom-8 right-8">
        <div className="relative">
          
          <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-20"></div>
          <div className="relative flex items-center justify-center transition-all duration-300 rounded-full shadow-lg cursor-pointer w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-xl hover:scale-110 group">
            <svg className="w-6 h-6 text-white transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </div>
        </div>
      </div>

      

      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 rounded-full top-1/4 w-96 h-96 bg-gradient-to-r from-blue-300/5 to-purple-300/5 blur-3xl"></div>
        <div className="absolute right-0 rounded-full bottom-1/4 w-96 h-96 bg-gradient-to-r from-purple-300/5 to-indigo-300/5 blur-3xl"></div>
      </div>
    </div>
  );
}
