import { useState } from 'react';
import Navbar from '../../components/WeekendUX/Navbar';
import Footer from '../../components/WeekendUX/Footer';
import mapImg from '../../image/map.png';

function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! We will get back to you shortly.');
    setFormData({ firstName: '', lastName: '', email: '', message: '' });
  };

  return (
    <div>
      <Navbar />

      <main>
        <section>
          <h1>Contact Us</h1>

          <div>
            {/* Contact Form */}
            <div>
              <h2>Leave us a message</h2>
              <form onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="firstName">First Name</label>
                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Write your message here..."
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit">Send</button>
              </form>
            </div>

            {/* Contact Info */}
            <aside>
              <address>
                <h3>Our Address</h3>
                <p>
                  Weekend UX, B 37/3 Ground Floor Double Story<br />
                  Ramesh Nagar, Near Raja Garden Chowk.<br />
                  Delhi: 110015
                </p>

                <h3>Phone</h3>
                <p><a href="tel:+919599272754">+91 9599272754</a></p>

                <h3>Email</h3>
                <p><a href="mailto:hello@info.com.ng">hello@info.com.ng</a></p>
              </address>

              <nav aria-label="Social media links">
                <h3>Follow Us</h3>
                <ul>
                  <li><a href="#">YouTube</a></li>
                  <li><a href="#">Instagram</a></li>
                  <li><a href="#">Facebook</a></li>
                  <li><a href="#">Twitter</a></li>
                </ul>
              </nav>

              <div>
                <img
                  src={mapImg}
                  alt="Map showing Weekend UX office location"
                />
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ContactUs;
