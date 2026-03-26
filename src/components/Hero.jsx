import { FaGithub, FaLinkedin, FaTwitter, FaDownload, FaWhatsapp } from 'react-icons/fa'

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <div className="text-center md:text-left">
          <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-2">Hello, I'm</p>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Peter Misik
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-600 dark:text-gray-400 mb-6">
            Tech Enthusiast | Web Developer | Software Engineer
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg">
            Passionate about building innovative solutions and creating seamless digital experiences.Focused on scalable web apps, real-time systems, and clean UI/UX.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
            >
              Get In Touch
            </a>
            <a
              href="#"
              className="px-8 py-3 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <FaDownload /> Resume
            </a>
          </div>
          <div className="flex gap-4 mt-8 justify-center md:justify-start">
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              <FaGithub size={24} />
            </a>
            <a href="#" className="text-blue-600 dark:text-blue-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              <FaLinkedin size={24} />
            </a>
            <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              <FaTwitter size={24} />
            </a>
            <a href="#" className="text-green-600 dark:text-green-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              <FaWhatsapp size={24} />
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-74 h-74 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-1">
              <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <span className="text-6xl"> <img src="/photo-bg.png" alt="w-54 h-54 md:w-61 md:h-61 rounded-full" className="relative w-78 h-78 rounded-full " /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
