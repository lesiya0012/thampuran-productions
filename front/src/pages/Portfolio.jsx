import React from 'react';

const portfolioItems = [
  {
    title: 'Films',
    image: 'images/download(1).jpg',
    category: 'Feature & Short Films',
  },
  {
    title: 'Model Shoot',
    image: '/images/model.jpg',
    category: 'Fashion & Editorial Photography',
  },
  {
    title: 'Ad Shoot',
    image: '/images/ad.jpg',
    category: 'Commercials & Campaigns',
  },
  {
    title: 'Branding',
    image: '/images/branding.jpg',
    category: 'Corporate Identity & Design',
  },
  {
    title: 'Music Video',
    image: '/images/music.jpg',
    category: 'Creative Direction & Videography',
  },
];

const PortfolioPage = () => {
  return (
    <section className="bg-black min-h-screen py-16 px-6 text-white">
      <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
        Our <span className="text-white">Portfolio</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {portfolioItems.map((item, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-lg overflow-hidden shadow-md hover:shadow-yellow-500/20 transition duration-300 transform hover:scale-105 w-full max-w-sm"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold text-yellow-400 mb-1">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm">{item.category}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PortfolioPage;