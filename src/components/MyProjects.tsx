import { useState } from 'react'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'

type ProjectCategory = 'all' | 'ml'

const projects = [
  {
    id: 1,
    category: 'ml',
    title: 'Enveda CASMI 2026 - Molecule Identification',
    description: 'Built calibrated asymmetric precursor-mass filtering and LightGBM ranking for identifying 2D structures from MS/MS spectra. Reduced the candidate search space by about 34% at over 99% recall; achieved 0.472 MRR@25.',
    image: 'https://picsum.photos/400/252',
    githubLink: 'https://www.kaggle.com/competitions/enveda-CASMI26-molecule-id-mass-spectra/leaderboard',
    demoLink: '#',
    tags: ['Python', 'LightGBM', 'Ranking', 'Feature Engineering', 'MRR@25: 0.472']
  },
  {
    id: 2,
    category: 'ml',
    title: 'RSNA Knee Abnormality Detection',
    description: 'Built a DICOM-based pipeline to classify 12 study-level conditions across 4,407 knee MRI studies using report-derived soft labels and a DINOv2 vision transformer. Achieved 0.8927 reader AUC.',
    image: 'https://picsum.photos/400/253',
    githubLink: 'https://www.kaggle.com/competitions/rsna-knee-abnormality-detection/leaderboard',
    demoLink: '#',
    tags: ['PyTorch', 'DINOv2', 'Computer Vision', 'DICOM', 'AUC: 0.8927']
  },
  {
    id: 3,
    category: 'ml',
    title: 'Verifiable Quantum Circuit Compilation',
    description: 'Developed a salt-robust multi-component portfolio for DF-THC block encoding of the FeMoCo Hamiltonian, reducing compiler cost by about 10x against the baseline with reproducible cryptographic verification.',
    image: 'https://picsum.photos/400/254',
    githubLink: 'https://www.kaggle.com/competitions/google-verifiable-quantum-circuit-compilation/leaderboard',
    demoLink: '#',
    tags: ['Optimization', 'Quantum Computing', 'Verification', 'Compiler cost: about 10x lower']
  }
]

const categoryConfig = {
  all: { label: 'All Projects', color: 'from-slate-500 to-gray-600', bgColor: 'from-slate-100 to-gray-200' },
  ml: { label: 'Machine Learning', color: 'from-blue-600 to-indigo-600', bgColor: 'from-blue-100 to-indigo-100' },
}

const MyProjects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(project => project.category === activeCategory)

  return (
    <section className="mb-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-blue-800 dark:from-white dark:to-blue-200 bg-clip-text text-transparent">
          My Projects
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-6"></div>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
          A showcase of my work across different technologies and domains
        </p>
      </motion.div>
      
      <motion.div 
        className="mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="flex flex-wrap justify-center gap-4">
          {Object.entries(categoryConfig).map(([category, config]) => (
            <motion.button 
              key={category}
              onClick={() => setActiveCategory(category as ProjectCategory)}
              className={`group relative px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                activeCategory === category 
                  ? `bg-gradient-to-r ${config.color} text-white shadow-lg scale-105` 
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {config.label}
              {activeCategory === category && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-2xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <ProjectCard
              image={project.image}
              title={project.title}
              description={project.description}
              githubLink={project.githubLink}
              demoLink={project.demoLink}
              tags={project.tags}
            />
          </motion.div>
        ))}
      </motion.div>
      
      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-16"
        >
          <div className="bg-slate-100 dark:bg-slate-800 rounded-3xl p-12 max-w-md mx-auto">
            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-4">
              No projects found
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Try selecting a different category to see more projects.
            </p>
          </div>
        </motion.div>
      )}
    </section>
  )
}

export default MyProjects
