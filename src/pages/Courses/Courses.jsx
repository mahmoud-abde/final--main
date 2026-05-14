import { useState } from 'react';
import Navbar from '../../components/WeekendUX/Navbar';
import Footer from '../../components/WeekendUX/Footer';

import courseImg1 from '../../image/corursr-01.png';
import courseImg2 from '../../image/corursr-02.png';
import courseImg3 from '../../image/corursr-03.png';
import courseImg4 from '../../image/corursr-04.png';
import courseImg5 from '../../image/corursr-05.png';
import courseImg6 from '../../image/corursr-06.png';
import courseImg7 from '../../image/corursr-07.png';
import courseImg8 from '../../image/corursr-08.png';
import courseImg9 from '../../image/corursr-09.png';
import courseImg10 from '../../image/corursr-10.png';

import avatar1 from '../../image/alexander.jpg';
import avatar2 from '../../image/leon.jpg';
import avatar3 from '../../image/nubleson.jpg';
import avatar4 from '../../image/photo.jpg';

const allCourses = [
  {
    id: 1,
    title: 'Figma UI UX Design Essentials',
    category: 'DESIGN',
    image: courseImg1,
    description: 'Master the complete Figma workflow from wireframes to high-fidelity prototypes.',
    rating: 4.8,
    instructor: 'Jane Cooper',
    instructorAvatar: avatar1,
    duration: '4h 30min',
    enrolled: 1340,
    price: '$17.84',
  },
  {
    id: 2,
    title: 'Advanced UI Design Mastery',
    category: 'DESIGN',
    image: courseImg2,
    description: 'Push your UI skills further with advanced component systems and design tokens.',
    rating: 4.9,
    instructor: 'Marcus Lee',
    instructorAvatar: avatar2,
    duration: '5h 45min',
    enrolled: 890,
    price: '$24.99',
  },
  {
    id: 3,
    title: 'Motion Graphics Fundamentals',
    category: 'DESIGN',
    image: courseImg3,
    description: 'Bring your designs to life with animation principles and motion design.',
    rating: 4.6,
    instructor: 'Sarah Lin',
    instructorAvatar: avatar3,
    duration: '3h 30min',
    enrolled: 720,
    price: '$15.99',
  },
  {
    id: 4,
    title: 'Web Development with React',
    category: 'DEVELOPMENT',
    image: courseImg4,
    description: 'Build modern web apps with React hooks and ecosystem tools.',
    rating: 4.9,
    instructor: 'Ahmed Karim',
    instructorAvatar: avatar4,
    duration: '8h 10min',
    enrolled: 2500,
    price: '$32.00',
  },
  {
    id: 5,
    title: 'Product Management Foundations',
    category: 'BUSINESS',
    image: courseImg5,
    description: 'Learn to drive product strategy, roadmaps, and user research.',
    rating: 4.7,
    instructor: 'Priya Sharma',
    instructorAvatar: avatar1,
    duration: '6h 00min',
    enrolled: 1450,
    price: '$28.50',
  },
  {
    id: 6,
    title: 'Typography Masterclass',
    category: 'DESIGN',
    image: courseImg6,
    description: 'Master the art of type — pairing, hierarchy, and readability.',
    rating: 4.5,
    instructor: 'Elena Vasquez',
    instructorAvatar: avatar2,
    duration: '2h 50min',
    enrolled: 870,
    price: '$12.99',
  },
  {
    id: 7,
    title: 'Branding & Identity Design',
    category: 'MARKETING',
    image: courseImg7,
    description: 'Create powerful brand identities that stand out in any market.',
    rating: 4.6,
    instructor: 'Chris Martinez',
    instructorAvatar: avatar3,
    duration: '4h 15min',
    enrolled: 930,
    price: '$19.99',
  },
  {
    id: 8,
    title: 'JavaScript Deep Dive',
    category: 'DEVELOPMENT',
    image: courseImg8,
    description: 'From closures to async/await — master JS from the ground up.',
    rating: 4.8,
    instructor: 'Kyle Thompson',
    instructorAvatar: avatar4,
    duration: '10h 30min',
    enrolled: 1800,
    price: '$45.00',
  },
  {
    id: 9,
    title: 'UX Research Methods',
    category: 'DESIGN',
    image: courseImg9,
    description: 'User interviews, usability tests, surveys, and synthesis techniques.',
    rating: 4.5,
    instructor: 'Maria Johnson',
    instructorAvatar: avatar1,
    duration: '3h 45min',
    enrolled: 780,
    price: '$22.00',
  },
  {
    id: 10,
    title: 'Design Systems at Scale',
    category: 'DESIGN',
    image: courseImg10,
    description: 'Build, document, and maintain scalable design systems for teams.',
    rating: 4.9,
    instructor: 'David Park',
    instructorAvatar: avatar2,
    duration: '5h 20min',
    enrolled: 1300,
    price: '$35.00',
  },
  {
    id: 11,
    title: 'Micro-interactions Design',
    category: 'DESIGN',
    image: courseImg1,
    description: 'Create delightful micro-animations that improve UX significantly.',
    rating: 4.4,
    instructor: 'Anna Kim',
    instructorAvatar: avatar3,
    duration: '2h 30min',
    enrolled: 620,
    price: '$14.00',
  },
];

const categories = ['All', 'DESIGN', 'DEVELOPMENT', 'BUSINESS', 'MARKETING'];

function Courses() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Most Popular');

  const filtered = activeCategory === 'All'
    ? allCourses
    : allCourses.filter((c) => c.category === activeCategory);

  return (
    <div>
      <Navbar />

      <main>
        <header>
          <p>BROWSE CATALOG</p>
          <h1>Our Most Popular Classes</h1>
          <p>Choose from over 500 expert-led courses in design, development, business, and more.</p>

          <nav aria-label="Course categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </nav>

          <div>
            <button type="button">Filter</button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort courses"
            >
              <option>Most Popular</option>
              <option>Highest Rated</option>
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>

          <p>Showing {filtered.length} courses</p>
        </header>

        <section aria-label="Course grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', padding: '2rem 0' }}>
          {filtered.map((course) => (
            <div key={course.id} style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', border: '1px solid #f3f4f6' }}>
              <img src={course.image} alt={course.title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              <div style={{ padding: '1.25rem' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#20B486', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{course.category}</span>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0.5rem 0', color: '#111827' }}>{course.title}</h3>
                <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '1rem', lineHeight: 1.5 }}>{course.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <img src={course.instructorAvatar} alt={course.instructor} style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }} />
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#374151' }}>{course.instructor}</span>
                  </div>
                  <span style={{ fontSize: '1rem', fontWeight: 800, color: '#20B486' }}>{course.price}</span>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Courses;
