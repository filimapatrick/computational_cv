'use client';

import PhotoStory from './PhotoStory';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  FaBrain, 
  FaCode, 
  FaGraduationCap, 
  FaGlobeAfrica, 
  FaBuilding,
  FaArrowRight
} from 'react-icons/fa';

const fadeInUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const focusAreas = [
  {
    title: 'Scientific Computing & Neuroinformatics',
    icon: FaBrain,
    description: 'Building software infrastructure that makes complex neuroimaging analysis reproducible, accessible, and scalable across distributed HPC and cloud systems.',
    highlights: [
      'Neuroimaging workflow automation (MRI, fMRI, BIDS standards)',
      'Integration with scientific toolchains (FSL, FreeSurfer, MNE)',
      'FAIR data governance and open repository infrastructure'
    ]
  },
  {
    title: 'Full-Stack Software Engineering',
    icon: FaCode,
    description: 'Designing reliable applications for scientific, healthcare, and education environments with modern web and mobile technologies.',
    highlights: [
      'React, Next.js, and TypeScript frontend platforms',
      'Python scientific backend services and REST APIs',
      'Observability and pipeline diagnostics using the ELK stack'
    ]
  },
  {
    title: 'Open Science & Capacity Building',
    icon: FaGlobeAfrica,
    description: 'Leading collaborative initiatives and software projects that expand neuroscience research capacity and open data practices across Africa.',
    highlights: [
      'Digital evaluation platforms for pan-African academic programs',
      'Technical workshops on scientific Python and neuroimaging data',
      'Community platforms supporting 2,000+ researchers and clinicians'
    ]
  }
];

const careerMilestones = [
  {
    role: 'Research Software Engineer',
    organization: 'Brainlife.io — University of Texas at Austin',
    period: '2025 – Present',
    icon: FaBrain,
    summary: 'Developing workflow observability tools, error diagnostic dashboards, and mobile monitoring platforms for large-scale distributed neuroimaging pipelines.'
  },
  {
    role: 'Neuroinformatics & Technical Product Lead',
    organization: 'African Brain Data Network (ABDN)',
    period: '2023 – Present',
    icon: FaGlobeAfrica,
    summary: 'Directing the architecture of digital platforms that promote FAIR data standards, fellowship evaluation workflows, and scientific collaboration across African institutions.'
  },
  {
    role: 'Wings Global Scholar',
    organization: 'University of Oxford',
    period: '2025 – 2026',
    icon: FaGraduationCap,
    summary: 'Selected for advanced graduate training in computational neuroimaging, reproducible workflows, and high-throughput MRI data analysis.'
  },
  {
    role: 'Software Engineer',
    organization: 'Lizard Global',
    period: '2022 – 2024',
    icon: FaBuilding,
    summary: 'Engineered commercial web and mobile products across workforce management, location services, and enterprise CMS platforms.'
  }
];

export default function About() {
  return (
    <motion.div 
      initial="initial"
      animate="animate"
      variants={staggerContainer}
      className="w-full space-y-14 pb-16"
    >
      <PhotoStory />

      {/* 2. THE INTERSECTION (NARRATIVE OVERVIEW) */}
      <motion.section variants={fadeInUp} className="space-y-6">
        <div className="border-b border-divider pb-3">
          <span className="text-xs font-semibold text-link uppercase tracking-wider block mb-1">
            Background & Perspective
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-heading tracking-tight">
            How I lead research and technology teams
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-copy leading-relaxed">
          <div className="bg-panel p-6 rounded-lg border border-divider space-y-3">
            <h3 className="font-bold text-heading text-sm sm:text-base flex items-center gap-2">
              <FaBrain className="text-link" />
              Research priorities
            </h3>
            <p>
              A brain scan can take days to process. When an analysis fails, researchers need to know which step went wrong and whether they can reuse earlier results.
            </p>
            <p>
              My experience analysing brain volumes led me to focus on making these problems easier to diagnose. At Brainlife.io, I developed tools for tracking jobs and investigating failures.
            </p>
          </div>

          <div className="bg-panel p-6 rounded-lg border border-divider space-y-3">
            <h3 className="font-bold text-heading text-sm sm:text-base flex items-center gap-2">
              <FaCode className="text-link" />
              Training and collaboration
            </h3>
            <p>
              In Kigali, I guided 18 researchers through organising MRI scans with ezBIDS and running analyses on brainlife.io.
            </p>
            <p>
              As an OxCIN Global Scholar, I also introduced participants to training and research opportunities at Oxford during a session with Professor Saad Jbabdi.
            </p>
          </div>
        </div>
      </motion.section>

      {/* 3. CORE FOCUS AREAS */}
      <motion.section variants={fadeInUp} className="space-y-6">
        <div className="border-b border-divider pb-3">
          <span className="text-xs font-semibold text-link uppercase tracking-wider block mb-1">
            Focus Areas
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-heading tracking-tight">
            Areas of Specialization
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {focusAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="bg-panel rounded-lg p-6 border border-divider hover:border-divider transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="p-2.5 rounded-xl bg-inset text-link w-fit border border-divider">
                    <Icon className="text-xl" />
                  </div>
                  <h3 className="text-base font-bold text-heading leading-snug">
                    {area.title}
                  </h3>
                  <p className="text-xs text-copy leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-divider space-y-2">
                  {area.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-copy">
                      <span className="w-1.5 h-1.5 rounded-full bg-link mt-1.5 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* 4. CAREER MILESTONES */}
      <motion.section variants={fadeInUp} className="space-y-6">
        <div className="border-b border-divider pb-3 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-link uppercase tracking-wider block mb-1">
              Timeline
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-heading tracking-tight">
              Roles & Milestones
            </h2>
          </div>
          <Link
            href="/experience"
            className="text-xs font-semibold text-link hover:text-link flex items-center gap-1.5 transition-colors"
          >
            <span>Detailed Experience</span>
            <FaArrowRight className="text-[10px]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {careerMilestones.map((milestone, idx) => {
            const MIcon = milestone.icon;
            return (
              <div
                key={idx}
                className="bg-panel p-5 rounded-lg border border-divider space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-heading">{milestone.role}</h3>
                    <p className="text-xs text-link font-medium">{milestone.organization}</p>
                  </div>
                  <span className="text-[11px] text-copy bg-inset px-2 py-0.5 rounded border border-divider shrink-0 font-mono">
                    {milestone.period}
                  </span>
                </div>
                <p className="text-xs text-copy leading-relaxed pt-1">
                  {milestone.summary}
                </p>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* 5. ACADEMIC FOUNDATION */}
      <motion.section variants={fadeInUp} className="space-y-6">
        <div className="bg-panel p-6 sm:p-8 rounded-lg border border-divider space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-divider">
            <FaGraduationCap className="text-xl text-link" />
            <h2 className="text-lg sm:text-xl font-bold text-heading">
              Academic Background
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-inset p-4 rounded-xl border border-divider space-y-1">
              <span className="text-[11px] text-link font-semibold uppercase tracking-wider block">Master's Degree</span>
              <p className="text-sm sm:text-base font-bold text-heading">M.Sc. Information Technology</p>
              <p className="text-xs text-copy">Miva Open University (2026–2027)</p>
            </div>

            <div className="bg-inset p-4 rounded-xl border border-divider space-y-1">
              <span className="text-[11px] text-link font-semibold uppercase tracking-wider block">Oxford Scholar</span>
              <p className="text-sm sm:text-base font-bold text-heading">Wings Global Scholar</p>
              <p className="text-xs text-copy">University of Oxford (2025–2026)</p>
            </div>

            <div className="bg-inset p-4 rounded-xl border border-divider space-y-1">
              <span className="text-[11px] text-link font-semibold uppercase tracking-wider block">Graduate Degree</span>
              <p className="text-sm sm:text-base font-bold text-heading">M.Sc. Neuroscience</p>
              <p className="text-xs text-copy">University of Port Harcourt (2021–2023)</p>
            </div>

            <div className="bg-inset p-4 rounded-xl border border-divider space-y-1">
              <span className="text-[11px] text-link font-semibold uppercase tracking-wider block">Undergraduate Degree</span>
              <p className="text-sm sm:text-base font-bold text-heading">B.Sc. Anatomy</p>
              <p className="text-xs text-copy">University of Port Harcourt (2014–2019)</p>
            </div>
          </div>
        </div>
      </motion.section>

    </motion.div>
  );
}