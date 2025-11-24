// src/pages/Gallery.js
import React, { useState, useRef } from 'react';
import { 
  FaImages, 
  FaUpload, 
  FaSearch, 
  FaFilter, 
  FaDownload, 
  FaExpand, 
  FaTimes,
  FaPlus,
  FaCamera,
  FaVideo,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaShare,
  FaHeart,
  FaEye
} from 'react-icons/fa';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([
    {
      id: 1,
      url: '/api/placeholder/400/300',
      title: 'Annual Sports Day 2024',
      description: 'Students participating in various athletic events and competitions',
      category: 'sports',
      date: '2024-02-15',
      location: 'School Grounds',
      likes: 42,
      views: 156,
      featured: true
    },
    {
      id: 2,
      url: '/api/placeholder/400/300',
      title: 'Science Fair Winners',
      description: 'Our students showcasing innovative projects at the national science fair',
      category: 'academic',
      date: '2024-03-10',
      location: 'STEM Lab',
      likes: 38,
      views: 142,
      featured: true
    },
    {
      id: 3,
      url: '/api/placeholder/400/300',
      title: 'Cultural Festival Performance',
      description: 'Traditional dance performance during our annual cultural festival',
      category: 'events',
      date: '2024-01-20',
      location: 'School Auditorium',
      likes: 56,
      views: 198,
      featured: false
    },
    {
      id: 4,
      url: '/api/placeholder/400/300',
      title: 'Graduation Ceremony',
      description: 'Class of 2024 graduation celebration with families and faculty',
      category: 'ceremony',
      date: '2024-07-15',
      location: 'Main Hall',
      likes: 89,
      views: 234,
      featured: true
    },
    {
      id: 5,
      url: '/api/placeholder/400/300',
      title: 'Art Exhibition',
      description: 'Student artwork display showcasing creativity and talent',
      category: 'arts',
      date: '2024-04-05',
      location: 'Art Gallery',
      likes: 34,
      views: 127,
      featured: false
    },
    {
      id: 6,
      url: '/api/placeholder/400/300',
      title: 'Basketball Tournament',
      description: 'Inter-school basketball competition finals',
      category: 'sports',
      date: '2024-03-22',
      location: 'Sports Complex',
      likes: 47,
      views: 163,
      featured: false
    },
    {
      id: 7,
      url: '/api/placeholder/400/300',
      title: 'Library Reading Session',
      description: 'Students engaged in reading and research activities',
      category: 'academic',
      date: '2024-02-28',
      location: 'School Library',
      likes: 29,
      views: 118,
      featured: false
    },
    {
      id: 8,
      url: '/api/placeholder/400/300',
      title: 'Music Concert',
      description: 'Annual music concert featuring school bands and orchestras',
      category: 'events',
      date: '2024-05-12',
      location: 'Auditorium',
      likes: 63,
      views: 187,
      featured: false
    },
    {
      id: 9,
      url: '/api/placeholder/400/300',
      title: 'Robotics Workshop',
      description: 'Students building and programming robots in STEM workshop',
      category: 'academic',
      date: '2024-06-08',
      location: 'Innovation Lab',
      likes: 51,
      views: 172,
      featured: true
    }
  ]);
  const [newImage, setNewImage] = useState({
    title: '',
    description: '',
    category: 'events',
    date: new Date().toISOString().split('T')[0],
    location: 'School Campus'
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const categories = [
    { id: 'all', name: 'All Photos', count: uploadedImages.length, icon: FaImages },
    { id: 'sports', name: 'Sports', count: uploadedImages.filter(img => img.category === 'sports').length, icon: FaCamera },
    { id: 'academic', name: 'Academic', count: uploadedImages.filter(img => img.category === 'academic').length, icon: FaCamera },
    { id: 'events', name: 'Events', count: uploadedImages.filter(img => img.category === 'events').length, icon: FaCamera },
    { id: 'ceremony', name: 'Ceremonies', count: uploadedImages.filter(img => img.category === 'ceremony').length, icon: FaCamera },
    { id: 'arts', name: 'Arts', count: uploadedImages.filter(img => img.category === 'arts').length, icon: FaCamera }
  ];

  const filteredImages = uploadedImages.filter(image => {
    const matchesCategory = activeCategory === 'all' || image.category === activeCategory;
    const matchesSearch = image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         image.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         image.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredImages = uploadedImages.filter(image => image.featured);
  const regularImages = filteredImages.filter(image => !image.featured);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      // Create a preview URL for the selected file
      const previewUrl = URL.createObjectURL(file);
      setNewImage(prev => ({ ...prev, preview: previewUrl }));
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) {
      alert('Please select an image to upload');
      return;
    }

    const newImageData = {
      id: uploadedImages.length + 1,
      url: newImage.preview || '/api/placeholder/400/300',
      title: newImage.title || 'Untitled',
      description: newImage.description || 'No description',
      category: newImage.category,
      date: newImage.date,
      location: newImage.location,
      likes: 0,
      views: 0,
      featured: false
    };

    setUploadedImages(prev => [newImageData, ...prev]);
    
    // Reset form
    setNewImage({
      title: '',
      description: '',
      category: 'events',
      date: new Date().toISOString().split('T')[0],
      location: 'School Campus'
    });
    setSelectedFile(null);
    setShowUploadModal(false);
    
    alert('Image uploaded successfully!');
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleDownload = (image) => {
    // In a real application, this would download the actual image file
    alert(`Downloading: ${image.title}`);
  };

  const handleLike = (imageId) => {
    setUploadedImages(prev => 
      prev.map(img => 
        img.id === imageId ? { ...img, likes: img.likes + 1 } : img
      )
    );
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-900 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Photo Gallery</h1>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto leading-relaxed">
              Explore visual moments from campus life, events, academic activities, 
              and celebrations at Bright Future Academy. Witness our journey through images.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 bg-white -mt-8 relative z-10 rounded-lg shadow-lg mx-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">{uploadedImages.length}</div>
              <div className="text-sm text-gray-600">Total Photos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">{categories.length - 1}</div>
              <div className="text-sm text-gray-600">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">
                {uploadedImages.reduce((sum, img) => sum + img.likes, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Likes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">
                {uploadedImages.reduce((sum, img) => sum + img.views, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Views</div>
            </div>
          </div>
        </div>
      </section>

      {/* Controls Section */}
      <section className="py-8 bg-white sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-indigo-600 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <category.icon className="mr-2" />
                  {category.name} ({category.count})
                </button>
              ))}
            </div>

            {/* Search and Upload */}
            <div className="flex gap-4">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search photos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-64"
                />
              </div>
              <button
                onClick={() => setShowUploadModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors flex items-center"
              >
                <FaUpload className="mr-2" />
                Upload Photo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Images */}
      {featuredImages.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <FaCamera className="text-indigo-600 mr-3" />
              Featured Photos
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredImages.map((image) => (
                <div key={image.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div 
                    className="h-64 bg-gradient-to-br from-indigo-200 to-indigo-300 relative cursor-pointer"
                    onClick={() => handleImageClick(image)}
                  >
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="flex space-x-4">
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleDownload(image); }}
                          className="bg-white bg-opacity-90 text-gray-800 p-3 rounded-full hover:bg-opacity-100 transition-all"
                        >
                          <FaDownload />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleImageClick(image); }}
                          className="bg-white bg-opacity-90 text-gray-800 p-3 rounded-full hover:bg-opacity-100 transition-all"
                        >
                          <FaExpand />
                        </button>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-semibold text-lg drop-shadow-lg">{image.title}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{image.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <FaCalendarAlt className="mr-1" />
                          {new Date(image.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center">
                          <FaMapMarkerAlt className="mr-1" />
                          {image.location}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button 
                          onClick={() => handleLike(image.id)}
                          className="flex items-center text-gray-500 hover:text-red-500 transition-colors"
                        >
                          <FaHeart className="mr-1" />
                          {image.likes}
                        </button>
                        <span className="flex items-center">
                          <FaEye className="mr-1" />
                          {image.views}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Gallery Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <FaImages className="text-indigo-600 mr-3" />
            Photo Gallery
          </h2>

          {regularImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {regularImages.map((image) => (
                <div 
                  key={image.id} 
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
                  onClick={() => handleImageClick(image)}
                >
                  <div className="aspect-w-4 aspect-h-3 bg-gradient-to-br from-gray-200 to-gray-300 relative">
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="flex space-x-2">
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleDownload(image); }}
                          className="bg-white bg-opacity-90 text-gray-800 p-2 rounded-full hover:bg-opacity-100 transition-all text-sm"
                        >
                          <FaDownload />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleImageClick(image); }}
                          className="bg-white bg-opacity-90 text-gray-800 p-2 rounded-full hover:bg-opacity-100 transition-all text-sm"
                        >
                          <FaExpand />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleLike(image.id); }}
                          className="bg-white bg-opacity-90 text-gray-800 p-2 rounded-full hover:bg-opacity-100 transition-all text-sm"
                        >
                          <FaHeart />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">{image.title}</h3>
                    <p className="text-gray-600 text-xs line-clamp-2 mb-2">{image.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{new Date(image.date).toLocaleDateString()}</span>
                      <div className="flex items-center space-x-2">
                        <span className="flex items-center">
                          <FaHeart className="mr-1" />
                          {image.likes}
                        </span>
                        <span className="flex items-center">
                          <FaEye className="mr-1" />
                          {image.views}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FaImages className="text-gray-400 text-4xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No photos found</h3>
              <p className="text-gray-600 mb-6">Try changing your search criteria or browse different categories.</p>
              <button
                onClick={() => setShowUploadModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center mx-auto"
              >
                <FaUpload className="mr-2" />
                Upload First Photo
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Image Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">Upload New Photo</h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                <FaTimes />
              </button>
            </div>
            
            <form onSubmit={handleUpload} className="p-6 space-y-6">
              {/* Image Upload Area */}
              <div>
                <label className="block text-gray-700 font-semibold mb-3">Select Image</label>
                <div 
                  className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-indigo-400 transition-colors"
                  onClick={triggerFileInput}
                >
                  {selectedFile ? (
                    <div className="relative">
                      <img 
                        src={newImage.preview} 
                        alt="Preview" 
                        className="mx-auto max-h-48 rounded-lg mb-4" 
                      />
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setSelectedFile(null); setNewImage(prev => ({ ...prev, preview: null })); }}
                        className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
                      >
                        ×
                      </button>
                      <p className="text-sm text-gray-600">{selectedFile.name}</p>
                    </div>
                  ) : (
                    <div>
                      <FaUpload className="text-gray-400 text-3xl mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">Click to upload an image</p>
                      <p className="text-gray-500 text-sm">JPG, PNG, GIF up to 10MB</p>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Title *</label>
                  <input
                    type="text"
                    value={newImage.title}
                    onChange={(e) => setNewImage(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Category *</label>
                  <select
                    value={newImage.category}
                    onChange={(e) => setNewImage(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    {categories.filter(cat => cat.id !== 'all').map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Date *</label>
                  <input
                    type="date"
                    value={newImage.date}
                    onChange={(e) => setNewImage(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Location</label>
                  <input
                    type="text"
                    value={newImage.location}
                    onChange={(e) => setNewImage(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    placeholder="Where was this taken?"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Description</label>
                <textarea
                  value={newImage.description}
                  onChange={(e) => setNewImage(prev => ({ ...prev, description: e.target.value }))}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  placeholder="Describe this photo..."
                ></textarea>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center"
                >
                  <FaUpload className="mr-2" />
                  Upload Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Image Preview Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">{selectedImage.title}</h3>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                <FaTimes />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="lg:w-2/3">
                  <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg h-96 flex items-center justify-center">
                    <FaCamera className="text-gray-400 text-4xl" />
                  </div>
                </div>
                
                <div className="lg:w-1/3 space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                    <p className="text-gray-600">{selectedImage.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold text-gray-700">Date:</span>
                      <p className="text-gray-600">{new Date(selectedImage.date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Location:</span>
                      <p className="text-gray-600">{selectedImage.location}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Category:</span>
                      <p className="text-gray-600 capitalize">{selectedImage.category}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Views:</span>
                      <p className="text-gray-600">{selectedImage.views}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4">
                    <button 
                      onClick={() => handleLike(selectedImage.id)}
                      className="flex items-center text-gray-600 hover:text-red-500 transition-colors"
                    >
                      <FaHeart className="mr-2" />
                      {selectedImage.likes} Likes
                    </button>
                    <button 
                      onClick={() => handleDownload(selectedImage)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center"
                    >
                      <FaDownload className="mr-2" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;