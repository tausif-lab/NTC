import { NextRequest, NextResponse } from 'next/server';
import { connect } from '../../../../config/config';
import workerques from '../../../../model/workerque'; // Your model

export async function GET(request: NextRequest) {
  try {
    await connect();

    const { searchParams } = new URL(request.url);
    const selectedClass = searchParams.get('class');
    const selectedSubject = searchParams.get('subject');
    const selectedChapter = searchParams.get('chapter');

    // Base filter for approved questions only
    const baseFilter: any = { approvalStatus: 'approved' };

    // Build cascading filters
    if (selectedClass) {
      baseFilter.selectedclass = selectedClass;
    }
    if (selectedSubject) {
      baseFilter.selectedsubject = selectedSubject;
    }
    if (selectedChapter) {
      baseFilter.selectedchapter = selectedChapter;
    }
     const getLocalFilterOptions = (selectedClass?: string, selectedSubject?: string, selectedChapter?: string) => {
     // Use the same constants as frontend
       const classSubjectMapping: Record<string, string[]> = {
       '6': ['Maths', 'Science', 'Social Science'],
       '7': ['Maths', 'Science', 'Social Science'],
       '8': ['Maths', 'Science', 'Social Science'],
       '9': ['Maths', 'Physics', 'Chemistry', 'Biology'],
       '10': ['Maths', 'Physics', 'Chemistry', 'Biology'],
       '11': ['Maths', 'Physics', 'Chemistry', 'Biology'],
       '12': ['Maths', 'Physics', 'Chemistry', 'Biology'],
       'Dropper': ['Maths', 'Physics', 'Chemistry', 'Biology'],
      };
  
     const subjectChapterMapping: { [key: string]: string[] } = {
        Physics: [
    'Mechanics',
    'Thermodynamics',
    'Optics',
    'Electricity and Magnetism',
    'Modern Physics',
    'Waves and Sound'
  ],
  Chemistry: [
    'Physical Chemistry',
    'Organic Chemistry',
    'Inorganic Chemistry',
    'Chemical Bonding',
    'Thermodynamics',
    'Electrochemistry'
  ],
  Maths: [
    'Algebra',
    'Calculus',
    'Trigonometry',
    'Coordinate Geometry',
    'Vectors',
    'Probability and Statistics'
  ],
  Biology: [
    'Cell Biology',
    'Genetics',
    'Evolution',
    'Ecology',
    'Human Physiology',
    'Plant Physiology'
  ],
  Science: [
    'Matter',
    'Force and Motion',
    'Energy',
    'Light',
    'Sound',
    'Electricity',
    'Living Organisms',
    'Environment'
  ],
  'Social Science': [
    'History',
    'Geography',
    'Civics',
    'Economics'
  ],
  SST: [
    'History',
    'Geography',
    'Political Science',
    'Economics',
    'Sociology',
    'Civics'
  ]
     };
  
      const chapterTopicMapping: { [key: string]: { [key: string]: string[] } } = {
         Physics: {
    'Mechanics': ['Kinematics', 'Laws of Motion', 'Work Energy Power', 'Rotational Motion', 'Gravitation'],
    'Thermodynamics': ['Heat Transfer', 'Laws of Thermodynamics', 'Kinetic Theory', 'Thermal Properties'],
    'Optics': ['Ray Optics', 'Wave Optics', 'Optical Instruments'],
    'Electricity and Magnetism': ['Electrostatics', 'Current Electricity', 'Magnetism', 'Electromagnetic Induction'],
    'Modern Physics': ['Dual Nature', 'Atoms', 'Nuclei', 'Semiconductors'],
    'Waves and Sound': ['Wave Motion', 'Sound Waves', 'Doppler Effect']
  },
  Chemistry: {
    'Physical Chemistry': ['Atomic Structure', 'Chemical Equilibrium', 'Ionic Equilibrium', 'Thermodynamics'],
    'Organic Chemistry': ['Hydrocarbons', 'Haloalkanes', 'Alcohols Phenols Ethers', 'Carbonyl Compounds'],
    'Inorganic Chemistry': ['Periodic Table', 'Chemical Bonding', 'Coordination Compounds', 's-block Elements'],
    'Chemical Bonding': ['Ionic Bonding', 'Covalent Bonding', 'Metallic Bonding', 'Molecular Orbital Theory'],
    'Thermodynamics': ['First Law', 'Second Law', 'Gibbs Free Energy', 'Entropy'],
    'Electrochemistry': ['Redox Reactions', 'Electrochemical Cells', 'Conductance', 'Batteries']
  },
  Maths: {
    'Algebra': ['Complex Numbers', 'Quadratic Equations', 'Sequences and Series', 'Binomial Theorem'],
    'Calculus': ['Limits', 'Derivatives', 'Integration', 'Differential Equations'],
    'Trigonometry': ['Trigonometric Ratios', 'Identities', 'Equations', 'Inverse Trigonometric Functions'],
    'Coordinate Geometry': ['Straight Lines', 'Circles', 'Parabola', 'Ellipse', 'Hyperbola'],
    'Vectors': ['Vector Algebra', 'Scalar and Vector Products', '3D Geometry'],
    'Probability and Statistics': ['Probability', 'Statistics', 'Permutations and Combinations']
  },
  Biology: {
    'Cell Biology': ['Cell Structure', 'Cell Division', 'Biomolecules', 'Cell Cycle'],
    'Genetics': ['Mendelian Genetics', 'Molecular Basis', 'DNA Replication', 'Gene Expression'],
    'Evolution': ['Origin of Life', 'Natural Selection', 'Adaptation', 'Speciation'],
    'Ecology': ['Ecosystem', 'Biodiversity', 'Environmental Issues', 'Population Ecology'],
    'Human Physiology': ['Digestion', 'Respiration', 'Circulation', 'Excretion', 'Nervous System'],
    'Plant Physiology': ['Photosynthesis', 'Respiration', 'Plant Growth', 'Mineral Nutrition']
  },
  Science: {
    'Matter': ['States of Matter', 'Atoms and Molecules', 'Structure of Atom'],
    'Force and Motion': ['Motion', 'Force', 'Gravitation'],
    'Energy': ['Work and Energy', 'Power', 'Conservation of Energy'],
    'Light': ['Reflection', 'Refraction', 'Human Eye'],
    'Sound': ['Production of Sound', 'Propagation of Sound', 'Human Ear'],
    'Electricity': ['Electric Current', 'Electric Circuits', 'Magnetic Effects'],
    'Living Organisms': ['Cell Structure', 'Tissues', 'Life Processes'],
    'Environment': ['Natural Resources', 'Pollution', 'Ecosystem']
  },
  'Social Science': {
    'History': ['Ancient India', 'Medieval India', 'Modern India'],
    'Geography': ['Earth', 'Climate', 'Natural Resources', 'Agriculture'],
    'Civics': ['Democracy', 'Government', 'Rights', 'Constitution'],
    'Economics': ['Economic Systems', 'Money', 'Globalization']
  },
  SST: {
    'History': ['Ancient India', 'Medieval India', 'Modern India', 'World History'],
    'Geography': ['Physical Geography', 'Human Geography', 'Indian Geography', 'World Geography'],
    'Political Science': ['Indian Constitution', 'Political Theory', 'Government Systems', 'International Relations'],
    'Economics': ['Microeconomics', 'Macroeconomics', 'Indian Economy', 'Development'],
    'Sociology': ['Social Institutions', 'Social Change', 'Social Stratification', 'Culture'],
    'Civics': ['Rights and Duties', 'Democracy', 'Governance', 'Justice']
  }
    };

    return {
    subjects: selectedClass ? classSubjectMapping[selectedClass] || [] : [],
    chapters: selectedSubject ? subjectChapterMapping[selectedSubject] || [] : [],
    topics: selectedSubject && selectedChapter 
      ? chapterTopicMapping[selectedSubject]?.[selectedChapter] || [] 
      : []
     };
   };
    // Fetch distinct values using aggregation (FAST!)
    const [subjects, chapters, topics, examTypes, difficulties, timeTakings, years] = await Promise.all([
      // Subjects: filtered by class only
      workerques.distinct('selectedsubject', {
        approvalStatus: 'approved',
        ...(selectedClass && { selectedclass: selectedClass })
      }),

      // Chapters: filtered by class + subject
      workerques.distinct('selectedchapter', {
        approvalStatus: 'approved',
        ...(selectedClass && { selectedclass: selectedClass }),
        ...(selectedSubject && { selectedsubject: selectedSubject })
      }),

      // Topics: filtered by class + subject + chapter
      workerques.distinct('topic', {
        approvalStatus: 'approved',
        ...(selectedClass && { selectedclass: selectedClass }),
        ...(selectedSubject && { selectedsubject: selectedSubject }),
        ...(selectedChapter && { selectedchapter: selectedChapter })
      }),

      // ExamTypes: filtered by all above
      workerques.distinct('examType', baseFilter),

      // Difficulties: filtered by all above
      workerques.distinct('difficulty', baseFilter),

      // TimeTakings: filtered by all above
      workerques.distinct('timeTaking', baseFilter),

      // Years: filtered by all above
      workerques.distinct('examYear', baseFilter)
    ]);

    return NextResponse.json({
      success: true,
      data: {
        subjects: subjects.filter(Boolean).sort(),
        chapters: chapters.filter(Boolean).sort(),
        topics: topics.filter(Boolean).sort(),
        examTypes: examTypes.filter(Boolean).sort(),
        difficulties: difficulties.filter(Boolean),
        timeTakings: timeTakings.filter(Boolean),
        years: years.filter(Boolean).sort((a, b) => b.localeCompare(a)) // Latest first
      }
    });
  } catch (error) {
    console.error('Filter options fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch filter options' },
      { status: 500 }
    );
  }
}