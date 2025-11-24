// src/pages/Admission.js
import React, { useState } from 'react';
import { 
  FaUserGraduate, 
  FaCalendarAlt, 
  FaFileAlt, 
  FaCheckCircle, 
  FaMoneyBillWave,
  FaDownload,
  FaArrowRight,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaHome,
  FaSchool,
  FaIdCard,
  FaBirthdayCake,
  FaTransgender,
  FaBook,
  FaCertificate,
  FaCamera
} from 'react-icons/fa';

const Admission = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [formData, setFormData] = useState({
    // Student Information
    studentFirstName: '',
    studentLastName: '',
    studentDob: '',
    studentGender: '',
    studentNationality: '',
    studentIdNumber: '',
    
    // Parent/Guardian Information
    parentFirstName: '',
    parentLastName: '',
    parentRelationship: '',
    parentPhone: '',
    parentEmail: '',
    parentOccupation: '',
    
    // Address Information
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    
    // Academic Information
    previousSchool: '',
    gradeApplying: '',
    previousGrade: '',
    academicInterests: '',
    
    // Documents
    documents: {
      birthCertificate: false,
      previousReports: false,
      idPhoto: false,
      medicalForm: false
    }
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          [name]: checked
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Application submitted successfully! We will contact you soon.');
  };

  const admissionSteps = [
    { number: 1, icon: FaFileAlt, title: "Application", description: "Complete online application form" },
    { number: 2, icon: FaCalendarAlt, title: "Assessment", description: "Entrance test and interview" },
    { number: 3, icon: FaCheckCircle, title: "Approval", description: "Admission committee review" },
    { number: 4, icon: FaMoneyBillWave, title: "Payment", description: "Fee payment and registration" },
    { number: 5, icon: FaUserGraduate, title: "Enrollment", description: "Orientation and class allocation" }
  ];

  const requiredDocuments = [
    { name: "Birth Certificate", description: "Original or certified copy", mandatory: true },
    { name: "Previous School Reports", description: "Last two years academic records", mandatory: true },
    { name: "Identification Photo", description: "Recent passport-sized photograph", mandatory: true },
    { name: "Medical Certificate", description: "Health clearance from registered doctor", mandatory: true },
    { name: "Immunization Records", description: "Vaccination history", mandatory: false },
    { name: "Recommendation Letter", description: "From previous school teacher", mandatory: false }
  ];

  const feeStructure = [
    { category: "Registration Fee", amount: "$100", description: "One-time non-refundable fee", due: "On application" },
    { category: "Tuition Fee (Annual)", amount: "$8,000", description: "Payable in three installments", due: "Before term start" },
    { category: "Technology Fee", amount: "$500", description: "Annual fee for tech resources", due: "Annually" },
    { category: "Activity Fee", amount: "$300", description: "Sports and extracurricular activities", due: "Per semester" },
    { category: "Laboratory Fee", amount: "$200", description: "Science and computer labs", due: "Per semester" },
    { category: "Development Fee", amount: "$150", description: "Infrastructure maintenance", due: "Annually" }
  ];

  const gradeLevels = [
    "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5",
    "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10",
    "Grade 11", "Grade 12"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-900 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Admission Process</h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto leading-relaxed mb-8">
              Welcome to Bright Future Academy! Begin your educational journey with us and 
              join our community of learners, innovators, and future leaders.
            </p>
            <button className="bg-white text-green-700 hover:bg-green-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center mx-auto">
              <FaUserGraduate className="mr-3" />
              Start Your Application
            </button>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Admission Procedure</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple and transparent 5-step process to join our academic community
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4 mb-12">
            {admissionSteps.map((step) => (
              <div key={step.number} className="text-center">
                <div className={`relative mb-4 ${
                  activeStep >= step.number ? 'text-green-600' : 'text-gray-400'
                }`}>
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 border-2 ${
                    activeStep >= step.number 
                      ? 'bg-green-600 text-white border-green-600' 
                      : 'bg-white text-gray-400 border-gray-300'
                  }`}>
                    <step.icon className="text-xl" />
                  </div>
                  <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-sm font-semibold ${
                    activeStep >= step.number ? 'text-green-600' : 'text-gray-400'
                  }`}>
                    Step {step.number}
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">{step.title}</h3>
                <p className="text-xs text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Required Documents</h2>
            <p className="text-xl text-gray-600">
              Prepare these documents before starting your application
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requiredDocuments.map((doc, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{doc.name}</h3>
                  {doc.mandatory && (
                    <span className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded-full">
                      Required
                    </span>
                  )}
                </div>
                <p className="text-gray-600 mb-4">{doc.description}</p>
                {!doc.mandatory && (
                  <span className="text-green-600 text-sm font-semibold">Optional</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Online Application Form */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Online Application Form</h2>
            <p className="text-xl text-gray-600">
              Complete all sections carefully. Fields marked with * are required.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
            {/* Student Information */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FaUser className="text-blue-600 mr-3" />
                Student Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">First Name *</label>
                  <input
                    type="text"
                    name="studentFirstName"
                    value={formData.studentFirstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="studentLastName"
                    value={formData.studentLastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Date of Birth *</label>
                  <input
                    type="date"
                    name="studentDob"
                    value={formData.studentDob}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Gender *</label>
                  <select
                    name="studentGender"
                    value={formData.studentGender}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Nationality *</label>
                  <input
                    type="text"
                    name="studentNationality"
                    value={formData.studentNationality}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">ID/Passport Number</label>
                  <input
                    type="text"
                    name="studentIdNumber"
                    value={formData.studentIdNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Parent/Guardian Information */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FaUser className="text-green-600 mr-3" />
                Parent/Guardian Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">First Name *</label>
                  <input
                    type="text"
                    name="parentFirstName"
                    value={formData.parentFirstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="parentLastName"
                    value={formData.parentLastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Relationship *</label>
                  <select
                    name="parentRelationship"
                    value={formData.parentRelationship}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Relationship</option>
                    <option value="father">Father</option>
                    <option value="mother">Mother</option>
                    <option value="guardian">Guardian</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="parentPhone"
                    value={formData.parentPhone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="parentEmail"
                    value={formData.parentEmail}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Occupation</label>
                  <input
                    type="text"
                    name="parentOccupation"
                    value={formData.parentOccupation}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FaSchool className="text-purple-600 mr-3" />
                Academic Information
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Previous School</label>
                  <input
                    type="text"
                    name="previousSchool"
                    value={formData.previousSchool}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Grade Applying For *</label>
                  <select
                    name="gradeApplying"
                    value={formData.gradeApplying}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Grade</option>
                    {gradeLevels.map(grade => (
                      <option key={grade} value={grade}>{grade}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-700 font-semibold mb-2">Academic Interests & Extracurricular Activities</label>
                  <textarea
                    name="academicInterests"
                    value={formData.academicInterests}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Please describe the student's academic interests, hobbies, and any extracurricular activities..."
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Document Checklist */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <FaFileAlt className="text-orange-600 mr-3" />
                Document Checklist
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {requiredDocuments.map((doc, index) => (
                  <div key={index} className="flex items-center">
                    <input
                      type="checkbox"
                      name={doc.name.toLowerCase().replace(/\s+/g, '')}
                      checked={formData.documents[doc.name.toLowerCase().replace(/\s+/g, '')]}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label className="ml-2 text-sm font-medium text-gray-900">
                      {doc.name} {doc.mandatory && <span className="text-red-500">*</span>}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-12 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center mx-auto"
              >
                <FaCheckCircle className="mr-3" />
                Submit Application
              </button>
              <p className="text-gray-600 mt-4 text-sm">
                By submitting this form, you agree to our terms and conditions
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Fee Structure</h2>
            <p className="text-xl text-gray-600">
              Transparent and competitive fee schedule for the academic year 2024
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 bg-green-600 text-white">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Annual Fee Breakdown</h3>
                <button className="bg-white text-green-700 hover:bg-green-50 px-6 py-2 rounded-lg font-semibold transition-colors duration-300 flex items-center">
                  <FaDownload className="mr-2" />
                  Download Fee Schedule
                </button>
              </div>
            </div>
            
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-700 font-semibold">Fee Category</th>
                  <th className="px-6 py-4 text-left text-gray-700 font-semibold">Amount</th>
                  <th className="px-6 py-4 text-left text-gray-700 font-semibold">Description</th>
                  <th className="px-6 py-4 text-left text-gray-700 font-semibold">Due Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {feeStructure.map((fee, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-900 font-medium">{fee.category}</td>
                    <td className="px-6 py-4 text-green-600 font-semibold">{fee.amount}</td>
                    <td className="px-6 py-4 text-gray-600">{fee.description}</td>
                    <td className="px-6 py-4 text-gray-600">{fee.due}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <div className="px-6 py-4 bg-gray-100 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-900">Total Annual Fees</h4>
                  <p className="text-sm text-gray-600">Excluding optional activities and uniforms</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">$9,250</div>
                  <div className="text-sm text-gray-600">Payable in installments</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <FaMoneyBillWave className="text-blue-600 text-3xl mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 mb-2">Scholarships Available</h4>
              <p className="text-gray-600 text-sm">Merit-based and need-based financial aid</p>
            </div>
            <div className="bg-green-50 rounded-lg p-6 text-center">
              <FaCalendarAlt className="text-green-600 text-3xl mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 mb-2">Flexible Payment Plans</h4>
              <p className="text-gray-600 text-sm">Monthly, quarterly, or annual payment options</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-6 text-center">
              <FaUserGraduate className="text-purple-600 text-3xl mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 mb-2">Sibling Discount</h4>
              <p className="text-gray-600 text-sm">10% discount for second and subsequent siblings</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admission;