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
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-purple-400/10 rounded-full blur-xl animate-float" style={{animationDelay: '1s'}}></div>
        
        <div className="relative max-w-6xl mx-auto px-8">
          <div className="text-center max-w-4xl mx-auto animate-slide-up">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full border border-blue-200/50 mb-8">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-pulse"></div>
              <span className="text-sm font-medium text-slate-600">Our Purpose</span>
            </div>
            



            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent mb-8 leading-tight">
              Mission Statement
            </h1>
            



            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-light">
            We're a passionate group committed to building a platform that connects parking space owners with drivers, 
            making city parking easier and more accessible.
            </p>
          </div>
        </div>
      </section>

      
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20 animate-slide-up">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-full border border-emerald-200/50 mb-6">
              <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></div>
              <span className="text-sm font-medium text-slate-600">Team</span>
            </div>
            


            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent mb-6">
              The Creators
            </h2>
            



            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We're a passionate group committed to building a platform that connects parking space owners with drivers, 
            making city parking easier and more accessible.
            </p>
          </div>




          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map(({ name, roles, email, image, bio }, index) => (
              <div
                key={email}
                className="group relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                



                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
                
                <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/50 hover:border-slate-300/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 animate-scale-in">
                                     
                   <div className="relative mb-6">
                     <div className="relative w-28 h-28 mx-auto">
                      

                      <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 animate-spin-slow"></div>
                      
                      
                      <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white shadow-lg group-hover:scale-110 transition-transform duration-500">
                        <Image
                          src={image}
                          alt={name}
                          fill
                          className={`object-cover ${name === 'Krishna Shenoy' ? 'scale-99' : ''} group-hover:scale-105 transition-transform duration-700`}
                          priority
                        />
                      </div>
                      
                      
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-400 rounded-full border-2 border-white flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  
                  


                  <div className="text-center space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                        {name}
                      </h3>
                      <p className="text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {roles.join(" • ")}
                      </p>
                    </div>
                    
                    <p className="text-sm text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                      {bio}
                    </p>
                    



                    
                    <div className="pt-4">
                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-blue-50 hover:to-purple-50 border border-slate-200 hover:border-blue-200 rounded-xl text-sm font-medium text-slate-700 hover:text-blue-600 transition-all duration-300 group/btn"
                      >
                        <svg className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                        </svg>
                        <span className="group-hover/btn:animate-shimmer">Email</span>
                      </a>
                    </div>
                  </div>
                  
                  



                  <div className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-45"></div>
                  <div className="absolute bottom-4 left-4 w-6 h-6 bg-gradient-to-br from-emerald-400/20 to-blue-400/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700" style={{transitionDelay: '0.1s'}}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      
      <div className="fixed bottom-8 right-8 z-10">
        <div className="relative">
          
          <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-20"></div>
          <div className="relative w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 cursor-pointer flex items-center justify-center group">
            <svg className="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </div>
        </div>
      </div>

      

      
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-r from-blue-300/5 to-purple-300/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-to-r from-purple-300/5 to-indigo-300/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
