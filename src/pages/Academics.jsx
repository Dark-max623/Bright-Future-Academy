// src/pages/Academics.js
import React, { useState } from 'react';
import { 
  FaGraduationCap, 
  FaBook, 
  FaFlask, 
  FaCalculator, 
  FaGlobe, 
  FaMusic, 
  FaPaintBrush, 
  FaLaptop,
  FaPlay,
  FaHeadphones,
  FaDownload,
  FaChartLine,
  FaTrophy,
  FaUserGraduate,
  FaSearch,
  FaVideo,
  FaMicroscope,
  FaFileAlt,
  FaAudioDescription
} from 'react-icons/fa';

const Academics = () => {
  const [activeTab, setActiveTab] = useState('curriculum');

  const curriculum = [
    {
      level: "Primary School (Grades 1-5)",
      subjects: ["English Language", "Mathematics", "Science", "Social Studies", "Creative Arts", "Physical Education"],
      focus: "Foundational skills development and holistic growth",
      icon: FaBook
    },
    {
      level: "Middle School (Grades 6-8)",
      subjects: ["Advanced Mathematics", "General Science", "Languages", "Computer Studies", "Life Skills", "Arts & Music"],
      focus: "Critical thinking and subject specialization introduction",
      icon: FaCalculator
    },
    {
      level: "High School - Science Stream",
      subjects: ["Physics", "Chemistry", "Biology", "Advanced Mathematics", "Computer Science", "Electives"],
      focus: "STEM education and research-oriented learning",
      icon: FaFlask
    },
    {
      level: "High School - Arts Stream",
      subjects: ["Literature", "History", "Geography", "Economics", "Business Studies", "Visual Arts"],
      focus: "Humanities and creative expression development",
      icon: FaPaintBrush
    }
  ];

  const academicExcellence = [
    {
      year: "2023",
      achievements: [
        "98% overall pass rate in national examinations",
        "25 students received full university scholarships",
        "1st place in National Science Olympiad",
        "95% university acceptance rate"
      ]
    },
    {
      year: "2022",
      achievements: [
        "97% overall pass rate",
        "International Math Competition gold medal",
        "Best performing school in the region",
        "20 students admitted to top 50 global universities"
      ]
    },
    {
      year: "2021",
      achievements: [
        "96% overall pass rate",
        "National debate competition winners",
        "STEM innovation award recipients",
        "Record number of distinction awards"
      ]
    }
  ];

  const learningResources = {
    studyMaterials: [
      { name: "Textbook Library", description: "Comprehensive digital textbook collection", icon: FaBook, count: "500+ books" },
      { name: "Study Guides", description: "Subject-specific study guides and notes", icon: FaFileAlt, count: "200+ guides" },
      { name: "Reference Materials", description: "Encyclopedias and research databases", icon: FaSearch, count: "50+ databases" }
    ],
    videoTutorials: [
      { subject: "Mathematics", videos: 150, duration: "45 hours", icon: FaCalculator },
      { subject: "Science", videos: 120, duration: "38 hours", icon: FaFlask },
      { subject: "Languages", videos: 80, duration: "25 hours", icon: FaGlobe },
      { subject: "Computer Science", videos: 100, duration: "30 hours", icon: FaLaptop }
    ],
    virtualLabs: [
      { name: "Physics Lab", experiments: 25, icon: FaMicroscope },
      { name: "Chemistry Lab", experiments: 30, icon: FaFlask },
      { name: "Biology Lab", experiments: 20, icon: FaMicroscope },
      { name: "Computer Lab", projects: 15, icon: FaLaptop }
    ],
    practiceExercises: [
      { subject: "Mathematics", exercises: 500, difficulty: "Beginner to Advanced", icon: FaCalculator },
      { subject: "Science", exercises: 400, difficulty: "Comprehensive", icon: FaFlask },
      { subject: "Languages", exercises: 300, difficulty: "Interactive", icon: FaGlobe }
    ],
    pastPapers: [
      { year: "2023", subjects: ["All Core Subjects"], downloads: 1250, icon: FaDownload },
      { year: "2022", subjects: ["Mathematics", "Science", "Languages"], downloads: 980, icon: FaDownload },
      { year: "2021", subjects: ["All Subjects"], downloads: 850, icon: FaDownload },
      { year: "2020", subjects: ["Core Curriculum"], downloads: 720, icon: FaDownload }
    ],
    audioLabs: [
      { name: "Language Pronunciation", lessons: 50, duration: "15 hours", icon: FaAudioDescription },
      { name: "Science Explanations", topics: 75, duration: "20 hours", icon: FaHeadphones },
      { name: "Literature Analysis", books: 30, duration: "25 hours", icon: FaBook }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Academic Excellence</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Comprehensive educational programs designed to nurture intellectual curiosity, 
              critical thinking, and lifelong learning skills for future success.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-white sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto space-x-1">
            {[
              { id: 'curriculum', label: 'Curriculum', icon: FaBook },
              { id: 'excellence', label: 'Academic Excellence', icon: FaTrophy },
              { id: 'resources', label: 'Learning Resources', icon: FaLaptop }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-4 font-semibold transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-500'
                }`}
              >
                <tab.icon className="mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      {activeTab === 'curriculum' && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Curriculum</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive and balanced curriculum designed for holistic development
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {curriculum.map((program, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow">
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-blue-100 rounded-lg mr-4">
                      <program.icon className="text-blue-600 text-2xl" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{program.level}</h3>
                      <p className="text-gray-600">{program.focus}</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Core Subjects:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.subjects.map((subject, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 font-semibold flex items-center">
                    View Detailed Syllabus <FaPlay className="ml-2 text-sm" />
                  </button>
                </div>
              ))}
            </div>

            {/* Teaching Methodology */}
            <div className="mt-16 bg-gradient-to-r from-blue-50 to-gray-100 rounded-2xl p-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">Teaching Methodology</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-md">
                    <FaUserGraduate className="text-blue-600 text-2xl" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Student-Centered Learning</h4>
                  <p className="text-gray-600 text-sm">Focus on individual learning styles and needs</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-md">
                    <FaChartLine className="text-green-600 text-2xl" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Progressive Assessment</h4>
                  <p className="text-gray-600 text-sm">Continuous evaluation and feedback system</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-md">
                    <FaLaptop className="text-purple-600 text-2xl" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Technology Integration</h4>
                  <p className="text-gray-600 text-sm">Digital tools and resources for enhanced learning</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Academic Excellence Section */}
      {activeTab === 'excellence' && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Excellence</h2>
              <p className="text-xl text-gray-600">
                Celebrating outstanding achievements and continuous improvement
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Achievements Timeline */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Recent Achievements</h3>
                <div className="space-y-8">
                  {academicExcellence.map((yearData, index) => (
                    <div key={index} className="relative">
                      <div className="bg-blue-600 text-white rounded-lg px-4 py-2 inline-block mb-4">
                        <span className="font-bold">{yearData.year}</span>
                      </div>
                      <ul className="space-y-3">
                        {yearData.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start text-gray-700">
                            <FaTrophy className="text-yellow-500 mr-3 mt-1 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Performance Metrics</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-900">Overall Pass Rate</span>
                      <span className="font-bold text-green-600">98%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-green-600 h-3 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-900">University Acceptance</span>
                      <span className="font-bold text-blue-600">95%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-blue-600 h-3 rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-900">Scholarship Awards</span>
                      <span className="font-bold text-purple-600">25 students</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-purple-600 h-3 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="text-center bg-white p-4 rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-blue-600">150+</div>
                    <div className="text-sm text-gray-600">National Awards</div>
                  </div>
                  <div className="text-center bg-white p-4 rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-green-600">5000+</div>
                    <div className="text-sm text-gray-600">Successful Alumni</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Learning Resources Section */}
      {activeTab === 'resources' && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Learning Resources</h2>
              <p className="text-xl text-gray-600">
                Comprehensive digital learning materials and resources
              </p>
            </div>

            {/* Study Materials */}
            <div className="mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <FaBook className="text-blue-600 mr-3" />
                Study Materials
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {learningResources.studyMaterials.map((material, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-4">
                      <material.icon className="text-blue-600 text-2xl mr-3" />
                      <h4 className="font-semibold text-gray-900">{material.name}</h4>
                    </div>
                    <p className="text-gray-600 mb-3">{material.description}</p>
                    <span className="text-sm text-blue-600 font-semibold">{material.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Video Tutorials */}
            <div className="mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <FaVideo className="text-red-600 mr-3" />
                Video Tutorials
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {learningResources.videoTutorials.map((tutorial, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                    <tutorial.icon className="text-red-600 text-3xl mx-auto mb-4" />
                    <h4 className="font-semibold text-gray-900 mb-2">{tutorial.subject}</h4>
                    <p className="text-gray-600 text-sm mb-1">{tutorial.videos} videos</p>
                    <p className="text-gray-600 text-sm">{tutorial.duration} content</p>
                    <button className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                      Watch Now
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Virtual Labs */}
            <div className="mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <FaMicroscope className="text-green-600 mr-3" />
                Virtual Labs
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {learningResources.virtualLabs.map((lab, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                    <lab.icon className="text-green-600 text-3xl mx-auto mb-4" />
                    <h4 className="font-semibold text-gray-900 mb-2">{lab.name}</h4>
                    <p className="text-gray-600 text-sm">{lab.experiments || lab.projects} {lab.experiments ? 'experiments' : 'projects'}</p>
                    <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                      Access Lab
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Practice Exercises & Past Papers */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Practice Exercises */}
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <FaFileAlt className="text-purple-600 mr-3" />
                  Practice Exercises
                </h3>
                <div className="space-y-4">
                  {learningResources.practiceExercises.map((exercise, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <exercise.icon className="text-purple-600 text-xl mr-3" />
                          <div>
                            <h4 className="font-semibold text-gray-900">{exercise.subject}</h4>
                            <p className="text-gray-600 text-sm">{exercise.exercises} exercises</p>
                          </div>
                        </div>
                        <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-3 py-1 rounded-full">
                          {exercise.difficulty}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Past Papers */}
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <FaDownload className="text-orange-600 mr-3" />
                  Past Papers
                </h3>
                <div className="space-y-4">
                  {learningResources.pastPapers.map((paper, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-gray-900">{paper.year} Examination Papers</h4>
                        <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1 rounded-full">
                          {paper.downloads} downloads
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {paper.subjects.map((subject, idx) => (
                          <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                            {subject}
                          </span>
                        ))}
                      </div>
                      <button className="text-orange-600 hover:text-orange-800 font-semibold text-sm flex items-center">
                        Download Papers <FaDownload className="ml-2" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Audio Labs */}
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <FaAudioDescription className="text-indigo-600 mr-3" />
                Audio Learning Labs
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {learningResources.audioLabs.map((audio, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center mb-4">
                      <audio.icon className="text-indigo-600 text-2xl mr-3" />
                      <h4 className="font-semibold text-gray-900">{audio.name}</h4>
                    </div>
                    <p className="text-gray-600 mb-2">{audio.lessons || audio.topics || audio.books} {audio.lessons ? 'lessons' : audio.topics ? 'topics' : 'books'}</p>
                    <p className="text-gray-600 text-sm mb-4">{audio.duration} of content</p>
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center">
                      <FaHeadphones className="mr-2" />
                      Start Listening
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Academics;