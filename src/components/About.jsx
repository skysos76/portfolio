import { FaAward, FaUsers, FaProjectDiagram } from 'react-icons/fa'

const About = () => {
  const stats = [
    { icon: FaAward, label: 'Years Experience', value: '1+' },
    { icon: FaUsers, label: 'Happy Clients', value: '0+' },
    { icon: FaProjectDiagram, label: 'Projects Completed', value: '2+' },
  ]

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              Engineer by logic and developer by passion, crafting digital experiences that are efficient, scalable, and impactful.
              I specialize in React, Node.js, and modern web technologies to create seamless user experiences.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              When I’m not coding, I’m pushing limits—exploring new tech, contributing to open source, and sharing real knowledge. Growth isn’t optional, and clean, efficient code is the standard I stand by.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                  <stat.icon className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4"> 
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl h-48"></div>
            <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl h-48 mt-8"></div>
            <div className="bg-gradient-to-br from-pink-500 to-orange-400 rounded-2xl h-48 -mt-8"></div>
            <div className="bg-gradient-to-br from-orange-400 to-yellow-400 rounded-2xl h-48"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
