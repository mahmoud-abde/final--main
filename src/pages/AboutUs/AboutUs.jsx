import Navbar from '../../components/WeekendUX/Navbar';
import Footer from '../../components/WeekendUX/Footer';
import { Link } from 'react-router-dom';
import imageAbout1 from '../../image/image-about-01.jpg';
import imageAbout2 from '../../image/image-about-02.jpg';
import imageAbout3 from '../../image/image-about-03.jpg';

function AboutUs() {
  return (
    <div>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section>
          <div>
            <h1>About Us</h1>
            <p>
              WEEKEND UX — Providing The Best Opportunities To The Students Around The Globe.
              We are committed to delivering high-quality, expert-led design education that
              empowers learners to build successful careers in UX and UI design.
            </p>
            <Link to="/register">Join Us →</Link>
          </div>
          <div>
            <img src={imageAbout1} alt="Our office corridor" />
            <img src={imageAbout2} alt="Person working on laptop" />
          </div>
        </section>

        {/* Features Section */}
        <section>
          <div>
            <img src={imageAbout3} alt="Colorful lightbulbs representing ideas" />
          </div>
          <div>
            <p>Features</p>
            <h2>Why Choose Weekend UX For Your Learning Journey</h2>
            <p>
              Our platform offers a unique blend of theoretical knowledge and practical
              application, ensuring that every learner gains real-world skills they can
              apply immediately in their careers.
            </p>
            <p>
              With a community of over 250 expert instructors and thousands of active
              learners, Weekend UX provides an unmatched collaborative learning environment
              that fosters growth, creativity, and professional development.
            </p>
            <a href="#">Learn More →</a>
          </div>
        </section>

        {/* Benefits Section */}
        <section>
          <p>Our Benefits</p>
          <h2>By Joining WEEKEND UX Platform, One Can Avail a Lot Of Benefits.</h2>
          <ol>
            <li>
              <h3>01 — Standardization</h3>
              <p>Follow industry-standard workflows and best practices used by top design teams worldwide.</p>
            </li>
            <li>
              <h3>02 — Reduced Costs</h3>
              <p>Access premium design education at a fraction of the cost of traditional institutions.</p>
            </li>
            <li>
              <h3>03 — More Customization</h3>
              <p>Personalize your learning path and choose the courses that align with your career goals.</p>
            </li>
            <li>
              <h3>04 — Affordable Pricing</h3>
              <p>Flexible pricing plans to suit every budget, from students to working professionals.</p>
            </li>
            <li>
              <h3>05 — Learner Satisfaction</h3>
              <p>Our learners report over 95% satisfaction rate with course content and instruction quality.</p>
            </li>
            <li>
              <h3>06 — Multimedia Materials</h3>
              <p>Learn through videos, interactive exercises, downloadable resources, and live sessions.</p>
            </li>
          </ol>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default AboutUs;
