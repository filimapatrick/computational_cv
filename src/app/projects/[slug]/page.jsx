'use client';

import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  FaArrowLeft, 
  FaFlask, 
  FaDatabase, 
  FaMicrochip, 
  FaChartLine, 
  FaTerminal, 
  FaCheckCircle, 
  FaExclamationTriangle, 
  FaCode, 
  FaBook,
  FaGithub,
  FaExternalLinkAlt
} from 'react-icons/fa';
import { projectsData } from '../../../data/projectsData';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function ProjectDetail({ params }) {
  const resolvedParams = use(params);
  const project = projectsData.find(p => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <motion.div 
      initial="initial"
      animate="animate"
      variants={fadeInUp}
      className="w-full space-y-14 pb-20"
    >
      {/* Back Button */}
      <div>
        <Link 
          href="/experience#projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-panel text-copy hover:text-heading hover:bg-inset border border-divider text-xs font-semibold transition-all"
        >
          <FaArrowLeft className="text-link" />
          <span>Back to Projects & Experience</span>
        </Link>
      </div>

      {/* Header Banner */}
      <div className="bg-panel p-8 sm:p-10 rounded-lg border border-divider shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-inset text-link border border-divider">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-inset text-link border border-divider">
              {project.status}
            </span>
          </div>

          {project.license && (
            <span className="text-xs font-mono text-copy bg-panel px-3 py-1 rounded-md border border-divider">
              License: {project.license}
            </span>
          )}
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight leading-tight">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl font-medium text-link leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-purple-900/40">
          {project.techStack.map((tech, idx) => (
            <span 
              key={idx}
              className="bg-panel text-link px-3 py-1 rounded-lg text-xs font-medium border border-divider"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* CORE THESIS / SUMMARY BOX */}
      {project.summary && (
        <div className="bg-panel p-6 sm:p-8 rounded-lg border border-divider space-y-3">
          <div className="flex items-center gap-2 text-link font-bold text-sm uppercase tracking-wider">
            <FaFlask />
            <span>Core Research Ecosystem Vision</span>
          </div>
          <p className="text-heading text-base sm:text-lg leading-relaxed">
            {project.summary}
          </p>
        </div>
      )}

      {/* 7-PHASE ROADMAP & PROJECTS */}
      {project.phases && (
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaBook className="text-2xl text-link" />
            <h2 className="text-2xl sm:text-3xl font-bold text-heading">7-Phase Ecosystem Project Roadmap</h2>
          </div>

          <div className="space-y-8">
            {project.phases.map((p, pIdx) => (
              <div key={pIdx} className="bg-panel p-6 sm:p-8 rounded-lg border border-divider space-y-6">
                <h3 className="text-xl font-bold text-link">
                  {p.phase}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {p.projects.map((proj, prIdx) => (
                    <div key={prIdx} className="bg-inset p-5 rounded-lg border border-divider space-y-2">
                      <span className="text-xs font-bold text-link uppercase tracking-wider block">{proj.name}</span>
                      <p className="text-sm sm:text-base font-semibold text-heading">{proj.purpose}</p>
                      <p className="text-xs text-copy pt-1 leading-relaxed"><strong className="text-link">Contributions:</strong> {proj.contributions}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SHARED ARCHITECTURE */}
      {project.sharedArchitecture && (
        <section className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaCode className="text-2xl text-link" />
            <h2 className="text-2xl font-bold text-heading">Shared Core Architecture (afri_brain_core)</h2>
          </div>

          <div className="bg-inset p-6 rounded-lg border border-divider font-mono text-xs text-link space-y-2 shadow-sm">
            {project.sharedArchitecture.map((arch, aIdx) => (
              <div key={aIdx} className="flex items-center gap-2">
                <span className="text-link">├──</span>
                <span>{arch}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* HOSPITAL COHORTS & CLINICAL DATASET */}
      {project.hospitalCohorts && (
        <section className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaDatabase className="text-2xl text-link" />
            <h2 className="text-2xl font-bold text-heading">Multi-Center African Hospital Cohorts & Scanners</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.hospitalCohorts.map((hosp, hIdx) => (
              <div key={hIdx} className="bg-panel p-6 rounded-lg border border-divider space-y-2">
                <span className="text-xs font-bold text-link uppercase tracking-wider block">{hosp.type}</span>
                <h3 className="text-base font-bold text-heading">{hosp.name}</h3>
                <p className="text-xs text-copy">{hosp.location}</p>
                <span className="inline-block text-xs font-mono text-link bg-inset px-2.5 py-1 rounded-md border border-divider">
                  {hosp.specs}
                </span>
              </div>
            ))}
          </div>

          {/* Disease Distribution Table */}
          {project.diseaseDistribution && (
            <div className="bg-panel rounded-lg border border-divider overflow-hidden shadow-xl space-y-2">
              <div className="p-4 bg-inset border-b border-divider flex items-center justify-between">
                <span className="text-xs font-bold text-copy uppercase tracking-wider">Disease Pathology</span>
                <span className="text-xs font-bold text-link uppercase tracking-wider">Subjects (225 Total)</span>
              </div>
              <div className="divide-y divide-gray-800/60 text-sm sm:text-base">
                {project.diseaseDistribution.map((dis, dIdx) => (
                  <div key={dIdx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-inset/40">
                    <div>
                      <span className="font-bold text-heading block">{dis.disease}</span>
                      <span className="text-xs text-copy">{dis.pathology}</span>
                    </div>
                    <span className="font-semibold text-link shrink-0">{dis.subjects} subjects</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* FACTORIAL PREPROCESSING PIPELINES (A -> G) */}
      {project.pipelines && (
        <section className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaMicrochip className="text-2xl text-link" />
            <h2 className="text-2xl sm:text-3xl font-bold text-heading">Factorial Preprocessing Pipelines (Pipelines A → G)</h2>
          </div>

          <div className="space-y-4">
            {project.pipelines.map((pipe, pIdx) => (
              <div key={pIdx} className="bg-panel p-5 rounded-lg border border-divider space-y-1">
                <span className="text-xs font-bold text-link uppercase tracking-wider block">{pipe.name}</span>
                <p className="text-sm sm:text-base text-copy leading-relaxed">{pipe.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* EXPLAINABILITY ATTRIBUTION METHODS & RUBRIC */}
      {project.xaiMethods && (
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaFlask className="text-2xl text-link" />
            <h2 className="text-2xl sm:text-3xl font-bold text-heading">5-Attribution Explainability Framework</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.xaiMethods.map((xai, xIdx) => (
              <div key={xIdx} className="bg-panel p-5 rounded-lg border border-divider space-y-1">
                <span className="text-xs font-bold text-link uppercase tracking-wider block">{xai.type}</span>
                <h3 className="text-base font-bold text-heading">{xai.name}</h3>
                <p className="text-sm sm:text-base text-copy leading-relaxed">{xai.description}</p>
              </div>
            ))}
          </div>

          {/* Expert Scoring Rubric */}
          {project.scoringRubric && (
            <div className="bg-panel rounded-lg border border-divider overflow-hidden shadow-xl space-y-2">
              <div className="p-4 bg-inset border-b border-divider flex items-center justify-between">
                <span className="text-xs font-bold text-copy uppercase tracking-wider">Neuroradiologist 5-Point Likert Rubric</span>
                <span className="text-xs font-bold text-link uppercase tracking-wider">Clinical Plausibility Criteria</span>
              </div>
              <div className="divide-y divide-gray-800/60 text-sm sm:text-base">
                {project.scoringRubric.map((rub, rIdx) => (
                  <div key={rIdx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-inset/40">
                    <span className="font-bold text-link shrink-0">{rub.score}</span>
                    <span className="text-xs text-copy">{rub.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Anatomical Targets vs Implausible Shortcuts */}
          {project.anatomicalTargets && (
            <div className="bg-panel rounded-lg border border-divider overflow-hidden shadow-xl space-y-2">
              <div className="p-4 bg-inset border-b border-divider flex items-center justify-between">
                <span className="text-xs font-bold text-copy uppercase tracking-wider">Disease Pathology</span>
                <span className="text-xs font-bold text-link uppercase tracking-wider">Expected ROI vs. Shortcut Trap</span>
              </div>
              <div className="divide-y divide-gray-800/60 text-sm sm:text-base">
                {project.anatomicalTargets.map((anat, aIdx) => (
                  <div key={aIdx} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 hover:bg-inset/40 items-center">
                    <div className="md:col-span-3 font-bold text-heading">{anat.disease}</div>
                    <div className="md:col-span-5 text-xs text-link"><strong className="text-copy">Target ROI:</strong> {anat.targetROI}</div>
                    <div className="md:col-span-4 text-xs text-link"><strong className="text-copy">Shortcut Trap:</strong> {anat.shortcut}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* AFRICAN CLINICAL BRAIN MRI BENCHMARK TASKS & METRICS */}
      {project.benchmarkTasks && (
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaCheckCircle className="text-2xl text-link" />
            <h2 className="text-2xl sm:text-3xl font-bold text-heading">7 Standardized Afri-Brain-Bench Tasks</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.benchmarkTasks.map((bt, bIdx) => (
              <div key={bIdx} className="bg-panel p-5 rounded-lg border border-divider space-y-1">
                <span className="text-xs font-bold text-link uppercase tracking-wider block">{bt.name}</span>
                <p className="text-sm sm:text-base text-copy leading-relaxed">{bt.detail}</p>
              </div>
            ))}
          </div>

          {/* Benchmark Metrics & Axes */}
          {project.benchmarkMetrics && (
            <div className="bg-panel rounded-lg border border-divider overflow-hidden shadow-xl space-y-2">
              <div className="p-4 bg-inset border-b border-divider flex items-center justify-between">
                <span className="text-xs font-bold text-copy uppercase tracking-wider">Evaluation Axis</span>
                <span className="text-xs font-bold text-link uppercase tracking-wider">Target Metrics & Protocol</span>
              </div>
              <div className="divide-y divide-gray-800/60 text-sm sm:text-base">
                {project.benchmarkMetrics.map((bm, mIdx) => (
                  <div key={mIdx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-inset/40">
                    <span className="font-bold text-link shrink-0">{bm.axis}</span>
                    <span className="text-xs text-copy">{bm.metric}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* IMAGE QUALITY METRICS (IQMs) & QUALITY TIERS */}
      {project.iqmList && (
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaChartLine className="text-2xl text-link" />
            <h2 className="text-2xl sm:text-3xl font-bold text-heading">Objective Image Quality Metrics (IQMs) & Quality Tiers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.iqmList.map((iqm, iIdx) => (
              <div key={iIdx} className="bg-panel p-5 rounded-lg border border-divider space-y-1">
                <span className="text-xs font-bold text-link uppercase tracking-wider block">{iqm.name}</span>
                <p className="text-sm sm:text-base text-copy leading-relaxed">{iqm.metric}</p>
              </div>
            ))}
          </div>

          {/* Quality Stratification Tiers */}
          {project.qualityTiers && (
            <div className="bg-panel rounded-lg border border-divider overflow-hidden shadow-xl space-y-2">
              <div className="p-4 bg-inset border-b border-divider flex items-center justify-between">
                <span className="text-xs font-bold text-copy uppercase tracking-wider">Quality Stratification Tier</span>
                <span className="text-xs font-bold text-link uppercase tracking-wider">Cohort Characteristics & Degradation</span>
              </div>
              <div className="divide-y divide-gray-800/60 text-sm sm:text-base">
                {project.qualityTiers.map((qt, qIdx) => (
                  <div key={qIdx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-inset/40">
                    <span className="font-bold text-link shrink-0">{qt.tier}</span>
                    <span className="text-xs text-copy">{qt.description}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* DEEPACCESS-MRI OBJECTIVES & PROTOTYPE MODULES */}
      {project.objectives && (
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaFlask className="text-2xl text-link" />
            <h2 className="text-2xl sm:text-3xl font-bold text-heading">5 Translational Research Objectives</h2>
          </div>

          <div className="space-y-4">
            {project.objectives.map((obj, oIdx) => (
              <div key={oIdx} className="bg-panel p-5 rounded-lg border border-divider space-y-1">
                <span className="text-xs font-bold text-link uppercase tracking-wider block">{obj.name}</span>
                <p className="text-sm sm:text-base text-copy leading-relaxed">{obj.detail}</p>
              </div>
            ))}
          </div>

          {/* Prototype Modular Architecture */}
          {project.prototypeModules && (
            <div className="bg-panel rounded-lg border border-divider overflow-hidden shadow-xl space-y-2">
              <div className="p-4 bg-inset border-b border-divider flex items-center justify-between">
                <span className="text-xs font-bold text-copy uppercase tracking-wider">DeepAccess-MRI Software Prototype Module</span>
                <span className="text-xs font-bold text-link uppercase tracking-wider">Functional Clinical Deliverable</span>
              </div>
              <div className="divide-y divide-gray-800/60 text-sm sm:text-base">
                {project.prototypeModules.map((pm, pIdx) => (
                  <div key={pIdx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-inset/40">
                    <span className="font-bold text-link shrink-0">{pm.module}</span>
                    <span className="text-xs text-copy">{pm.description}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Planned Project Publications */}
          {project.plannedPapers && (
            <div className="bg-panel p-6 rounded-lg border border-divider space-y-3">
              <span className="text-xs font-bold text-link uppercase tracking-wider block">Planned Peer-Reviewed Publications & Doctoral Outputs</span>
              <div className="space-y-2 text-sm sm:text-base text-copy">
                {project.plannedPapers.map((paper, pIdx) => (
                  <div key={pIdx} className="flex items-center gap-2">
                    <span className="text-link font-bold">📄</span>
                    <span className="font-medium text-heading">{paper}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* GLM VS DEEP LEARNING FMRI METHODOLOGY & CONTRIBUTIONS */}
      {project.fmriDataset && (
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaBook className="text-2xl text-link" />
            <h2 className="text-2xl sm:text-3xl font-bold text-heading">NYU Slow Flanker fMRI Dataset (ds000102) & Setup</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-panel p-5 rounded-lg border border-divider space-y-1">
              <span className="text-xs font-bold text-link uppercase tracking-wider block">Source Dataset</span>
              <p className="text-sm font-bold text-heading">{project.fmriDataset.source}</p>
              <p className="text-xs text-copy">{project.fmriDataset.subjects}</p>
            </div>
            <div className="bg-panel p-5 rounded-lg border border-divider space-y-1">
              <span className="text-xs font-bold text-link uppercase tracking-wider block">Task & Acquisition</span>
              <p className="text-sm font-bold text-heading">{project.fmriDataset.task}</p>
              <p className="text-xs text-copy">{project.fmriDataset.scanner}</p>
            </div>
          </div>

          {/* 6 Novel Methodological Contributions */}
          {project.novelContributions && (
            <div className="space-y-4">
              <span className="text-xs font-bold text-link uppercase tracking-wider block">6 Novel Methodological Contributions</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.novelContributions.map((nc, nIdx) => (
                  <div key={nIdx} className="bg-panel p-5 rounded-lg border border-divider space-y-1">
                    <span className="text-xs font-bold text-link block">{nc.title}</span>
                    <p className="text-xs text-copy leading-relaxed">{nc.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6-Phase Experimental Methodology */}
          {project.fmriPhases && (
            <div className="bg-panel rounded-lg border border-divider overflow-hidden shadow-xl space-y-2">
              <div className="p-4 bg-inset border-b border-divider flex items-center justify-between">
                <span className="text-xs font-bold text-copy uppercase tracking-wider">Methodological Phase</span>
                <span className="text-xs font-bold text-link uppercase tracking-wider">Pipeline Specifications & FSL Execution</span>
              </div>
              <div className="divide-y divide-gray-800/60 text-sm sm:text-base">
                {project.fmriPhases.map((fp, fIdx) => (
                  <div key={fIdx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-inset/40">
                    <span className="font-bold text-link shrink-0">{fp.phase}</span>
                    <span className="text-xs text-copy">{fp.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* DATASET SPECIFICATIONS */}
      {project.datasetSpecs && (
        <section className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaDatabase className="text-2xl text-link" />
            <h2 className="text-2xl font-bold text-heading">Dataset Specifications & Modality Coverage</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-panel p-5 rounded-lg border border-divider space-y-2">
              <span className="text-xs font-semibold text-link uppercase tracking-wider">Cohort</span>
              <p className="text-sm font-bold text-heading">{project.datasetSpecs.subjects}</p>
            </div>
            <div className="bg-panel p-5 rounded-lg border border-divider space-y-2">
              <span className="text-xs font-semibold text-link uppercase tracking-wider">Scans</span>
              <p className="text-sm font-bold text-heading">{project.datasetSpecs.scans}</p>
            </div>
            <div className="bg-panel p-5 rounded-lg border border-divider space-y-2">
              <span className="text-xs font-semibold text-link uppercase tracking-wider">Scanner Environment</span>
              <p className="text-sm font-bold text-heading">{project.datasetSpecs.heterogeneity}</p>
            </div>
          </div>

          {/* Modality Availability Table */}
          {project.modalityAvailability && (
            <div className="bg-panel rounded-lg border border-divider overflow-hidden shadow-xl">
              <div className="p-4 bg-inset border-b border-divider flex items-center justify-between">
                <span className="text-xs font-bold text-copy uppercase tracking-wider">Sequence / Combination</span>
                <span className="text-xs font-bold text-link uppercase tracking-wider">Available Subjects (%)</span>
              </div>
              <div className="divide-y divide-gray-800/60 text-sm sm:text-base">
                {project.modalityAvailability.map((row, rIdx) => (
                  <div key={rIdx} className="p-4 flex justify-between items-center hover:bg-inset/40">
                    <span className="font-mono font-semibold text-link">{row.sequence}</span>
                    <span className="font-semibold text-heading">{row.subjects} subjects ({row.percentage})</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* CLINICAL EVALUATION TASKS */}
      {project.tasks && (
        <section className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaMicrochip className="text-2xl text-link" />
            <h2 className="text-2xl font-bold text-heading">Multi-Task Clinical Benchmarks</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.tasks.map((task, tIdx) => (
              <div key={tIdx} className="bg-panel p-6 rounded-lg border border-gray-700/70 space-y-2">
                <h3 className="text-base font-bold text-heading flex items-center gap-2">
                  <FaCheckCircle className="text-link text-sm" />
                  {task.name}
                </h3>
                <p className="text-sm sm:text-base text-copy leading-relaxed">{task.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PHYSICAL MRI DEGRADATIONS */}
      {project.degradations && (
        <section className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaExclamationTriangle className="text-2xl text-link" />
            <h2 className="text-2xl font-bold text-heading">Controlled Physical Degradation Axes (L0 → L3)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.degradations.map((deg, dIdx) => (
              <div key={dIdx} className="bg-panel p-6 rounded-lg border border-divider space-y-2">
                <span className="text-xs font-bold text-link uppercase tracking-wider block">{deg.type}</span>
                <p className="text-sm sm:text-base text-copy leading-relaxed">{deg.physics}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* RADIOMICS BENCHMARK FINDINGS */}
      {project.radiomicsResults && (
        <section className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-divider">
            <FaChartLine className="text-2xl text-link" />
            <h2 className="text-2xl font-bold text-heading">Phase 3A Radiomics Robustness Benchmark Results</h2>
          </div>

          <div className="bg-panel rounded-lg border border-divider overflow-hidden shadow-sm">
            <div className="grid grid-cols-12 p-4 bg-inset text-xs font-bold text-copy uppercase tracking-wider border-b border-divider">
              <div className="col-span-4">Corruption Tier</div>
              <div className="col-span-3 text-center">Macro F1</div>
              <div className="col-span-2 text-center">RRI</div>
              <div className="col-span-3 text-right">Impact</div>
            </div>
            <div className="divide-y divide-gray-800 text-sm sm:text-base">
              {project.radiomicsResults.map((res, idx) => (
                <div key={idx} className="grid grid-cols-12 p-4 items-center hover:bg-inset/40">
                  <div className="col-span-4 font-semibold text-heading">{res.tier}</div>
                  <div className="col-span-3 text-center font-mono font-bold text-link">{res.f1}</div>
                  <div className="col-span-2 text-center font-mono font-bold text-link">{res.rri}</div>
                  <div className="col-span-3 text-right text-copy font-medium">{res.impact}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* REPOSITORY ARCHITECTURE & COMMANDS */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 pb-2 border-b border-divider">
          <FaTerminal className="text-2xl text-link" />
          <h2 className="text-2xl font-bold text-heading">Execution Commands & Pipeline Workflow</h2>
        </div>

        <div className="bg-inset p-6 rounded-lg border border-divider font-mono text-xs text-copy space-y-4 shadow-sm overflow-x-auto">
          <div>
            <span className="text-copy"># 1. Train MONAI 3D DenseNet-121 Benchmark:</span>
            <div className="text-link pt-1">
              python src/models/cnn.py --model densenet121 --task task4 --epochs 50 --batch_size 4 --out_dir ./checkpoints/densenet
            </div>
          </div>

          <div>
            <span className="text-copy"># 2. Evaluate Degradation Robustness & RRI Metrics:</span>
            <div className="text-link pt-1">
              python src/evaluation/metrics.py --evaluate_robustness --model_dir ./checkpoints/ --out_dir ./results/
            </div>
          </div>

          <div>
            <span className="text-copy"># 3. Generate Grad-CAM Explainability Heatmaps under Perturbation:</span>
            <div className="text-link pt-1">
              python src/evaluation/explain.py --model_path ./checkpoints/densenet/best.pth --method gradcam --out_dir ./results/explanations/
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
