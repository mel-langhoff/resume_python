import about from '../assets/bottles/about.webp'
import resume from '../assets/bottles/resume.webp'
import projects from '../assets/bottles/projects.webp'
import art from '../assets/bottles/art.webp'
import special from '../assets/bottles/special_soda.webp'
import contact from '../assets/bottles/contact.webp'
import github from '../assets/bottles/github.webp'
import linkedin from '../assets/bottles/linkedin.webp'

export const bottles = [
  { id: 'about', image: about, x: 17.5, y: 71, url: '/about' },
  { id: 'resume', image: resume, x: 26, y: 71, url: '/resume' },
  { id: 'projects', image: projects, x: 34, y: 71, url: '/projects' },
  { id: 'art', image: art, x: 42, y: 71, url: 'https://drem-mel.com/' },
  { id: 'special', image: special, x: 50, y: 71, url: 'https://understudyitstechnically.art' },
  { id: 'contact', image: contact, x: 57.5, y: 71, url: '/contact' },
  { id: 'github', image: github, x: 65, y: 71, url: 'https://github.com/mel-langhoff' },
  { id: 'linkedin', image: linkedin, x: 72, y: 71, url: 'https://linkedin.com/in/melissalanghoff' }
]
