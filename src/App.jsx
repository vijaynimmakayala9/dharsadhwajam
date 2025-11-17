import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  Card,
  Button,
  Modal,
  Image,
  Badge,
  Spinner,
  Placeholder
} from "react-bootstrap";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // 🌈 MULTICOLOR GLASS STYLE
  const glass = {
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(255,255,255,0.3)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
    borderRadius: "20px",
    transition: "transform 0.3s, box-shadow 0.3s",
    overflow: "hidden"
  };

  const rainbowBorder = {
    border: "2px solid transparent",
    backgroundImage:
      "linear-gradient(white, white), linear-gradient(135deg, #ff7aa2, #ffcc00, #00e1ff, #b388ff)",
    backgroundOrigin: "border-box",
    backgroundClip: "padding-box, border-box",
    borderRadius: "18px",
  };

  const hoverGlow = {
    transform: "translateY(-10px)",
    boxShadow: "0 15px 40px rgba(255,255,255,0.4)",
  };

  // 🌈 Background Gradient
  const gradientBg = {
    background: "linear-gradient(135deg, #004cdb, #7d00ff, #ff007f, #ffcc00)",
    backgroundSize: "400% 400%",
    animation: "gradientFlow 14s ease infinite",
    minHeight: "100vh",
    paddingBottom: "50px",
  };

  // SAMPLE DATA
  const newsData = [
    {
      id: 1,
      title: "New Policy Declared",
      summary: "Major update by government affecting millions.",
      date: "Nov 15, 2025",
      category: "Politics",
      image: "https://placehold.co/300x200/ff007f/ffffff?text=Policy"
    },
    {
      id: 2,
      title: "Tech Advancements",
      summary: "Next-gen gadgets coming in 2025.",
      date: "Nov 14, 2025",
      category: "Technology",
      image: "https://placehold.co/300x200/00bcd4/ffffff?text=Tech"
    },
    {
      id: 3,
      title: "Healthcare Update",
      summary: "Medical innovation breakthrough.",
      date: "Nov 13, 2025",
      category: "Health",
      image: "https://placehold.co/300x200/ff9800/ffffff?text=Health"
    },
    {
      id: 4,
      title: "Environment Mission",
      summary: "Global eco-protection campaign",
      date: "Nov 12, 2025",
      category: "Environment",
      image: "https://placehold.co/300x200/4caf50/ffffff?text=Earth"
    },
    {
      id: 5,
      title: "Economic Growth",
      summary: "Quarterly results show positive trends.",
      date: "Nov 11, 2025",
      category: "Economy",
      image: "https://placehold.co/300x200/9c27b0/ffffff?text=Economy"
    },
    {
      id: 6,
      title: "Sports Victory",
      summary: "National team wins championship.",
      date: "Nov 10, 2025",
      category: "Sports",
      image: "https://placehold.co/300x200/ff5722/ffffff?text=Sports"
    },
  ];

  const postersData = [
    {
      id: 1,
      title: "Election 2025",
      image: "https://placehold.co/300x400/ff007f/ffffff?text=Election",
      category: "Politics"
    },
    {
      id: 2,
      title: "Tech Expo",
      image: "https://placehold.co/300x400/00bcd4/ffffff?text=Tech+Expo",
      category: "Technology"
    },
    {
      id: 3,
      title: "Health Awareness",
      image: "https://placehold.co/300x400/ff9800/ffffff?text=Health",
      category: "Health"
    },
    {
      id: 4,
      title: "Save Earth",
      image: "https://placehold.co/300x400/4caf50/ffffff?text=Save+Earth",
      category: "Environment"
    },
    {
      id: 5,
      title: "Education Reform",
      image: "https://placehold.co/300x400/9c27b0/ffffff?text=Education",
      category: "Education"
    },
    {
      id: 6,
      title: "Sports Championship",
      image: "https://placehold.co/300x400/ff5722/ffffff?text=Sports",
      category: "Sports"
    },
  ];

  const articlesData = [
    {
      id: 1,
      title: "Renewable Energy",
      author: "Samantha",
      date: "Nov 15",
      excerpt: "The future lies in sustainable energy...",
      category: "Technology",
      image: "https://placehold.co/300x200/ff4081/ffffff?text=Energy"
    },
    {
      id: 2,
      title: "AI in Healthcare",
      author: "Dr. Chen",
      date: "Nov 14",
      excerpt: "AI is transforming medical diagnosis...",
      category: "Health",
      image: "https://placehold.co/300x200/651fff/ffffff?text=AI+Health"
    },
    {
      id: 3,
      title: "Economy Explained",
      author: "Robert",
      date: "Nov 13",
      excerpt: "Global financial shift overview...",
      category: "Economy",
      image: "https://placehold.co/300x200/00bcd4/ffffff?text=Economy"
    },
    {
      id: 4,
      title: "Social Media Psychology",
      author: "Emily",
      date: "Nov 12",
      excerpt: "How platforms affect your mind...",
      category: "Psychology",
      image: "https://placehold.co/300x200/ff9100/ffffff?text=Social"
    },
    {
      id: 5,
      title: "Climate Change Impact",
      author: "Alex Morgan",
      date: "Nov 11",
      excerpt: "Effects on global ecosystems...",
      category: "Environment",
      image: "https://placehold.co/300x200/4caf50/ffffff?text=Climate"
    },
    {
      id: 6,
      title: "Future of Education",
      author: "Dr. Smith",
      date: "Nov 10",
      excerpt: "Digital transformation in learning...",
      category: "Education",
      image: "https://placehold.co/300x200/9c27b0/ffffff?text=Education"
    },
  ];

  const videosData = [
    {
      id: 1,
      title: "Policy Breakdown",
      thumbnail: "https://placehold.co/300x200/ff4081/ffffff?text=Video+1",
      duration: "8:45",
      category: "Politics"
    },
    {
      id: 2,
      title: "Tech Conference",
      thumbnail: "https://placehold.co/300x200/651fff/ffffff?text=Video+2",
      duration: "12:20",
      category: "Technology"
    },
    {
      id: 3,
      title: "Medical Demo",
      thumbnail: "https://placehold.co/300x200/00bcd4/ffffff?text=Video+3",
      duration: "10:15",
      category: "Health"
    },
    {
      id: 4,
      title: "Save Planet",
      thumbnail: "https://placehold.co/300x200/ff9100/ffffff?text=Video+4",
      duration: "15:40",
      category: "Environment"
    },
    {
      id: 5,
      title: "Economic Trends",
      thumbnail: "https://placehold.co/300x200/9c27b0/ffffff?text=Video+5",
      duration: "11:30",
      category: "Economy"
    },
    {
      id: 6,
      title: "Sports Highlights",
      thumbnail: "https://placehold.co/300x200/ff5722/ffffff?text=Video+6",
      duration: "9:15",
      category: "Sports"
    },
  ];

  const handleShowModal = (content) => {
    setModalContent(content);
    setShowModal(true);
  };

  // Filter functions
  const filterByCategory = (items, category) => {
    if (category === 'all') return items;
    return items.filter(item => item.category.toLowerCase() === category);
  };

  const filterBySearch = (items, query) => {
    if (!query) return items;
    return items.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.summary?.toLowerCase().includes(query.toLowerCase()) ||
      item.excerpt?.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    );
  };

  // Apply filters
  const filteredNews = filterBySearch(filterByCategory(newsData, activeCategory), searchQuery);
  const filteredPosters = filterBySearch(filterByCategory(postersData, activeCategory), searchQuery);
  const filteredArticles = filterBySearch(filterByCategory(articlesData, activeCategory), searchQuery);
  const filteredVideos = filterBySearch(filterByCategory(videosData, activeCategory), searchQuery);

  // Loading state
  if (isLoading) {
    return (
      <div style={gradientBg} className="d-flex align-items-center justify-content-center">
        <Spinner animation="border" variant="light" size="lg" />
      </div>
    );
  }

  return (
    <div style={gradientBg}>
      <style>
        {`
        @keyframes gradientFlow {
          0% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
          100% {background-position: 0% 50%;}
        }
        
        .pulse {
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4); }
          70% { box-shadow: 0 0 0 15px rgba(255, 255, 255, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
        }
        
        .glow {
          transition: all 0.3s ease;
        }
        
        .glow:hover {
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.6);
          transform: translateY(-5px);
        }
        
        .category-btn {
          transition: all 0.3s ease;
          border-radius: 50px;
          margin: 5px;
        }
        
        .category-btn:hover {
          transform: scale(1.05);
        }
        
        .category-btn.active {
          background: linear-gradient(135deg, #ff7aa2, #ffcc00, #00e1ff, #b388ff);
          color: white;
        }
        
        .search-input {
          border-radius: 50px;
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
        }
        
        .search-input:focus {
          box-shadow: 0 0 0 0.2rem rgba(255, 255, 255, 0.25);
          background: rgba(255, 255, 255, 0.2);
          color: white;
        }
        
        .search-input::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }
        `}
      </style>

      {/* 🌈 NAVBAR */}
      <Navbar
        fixed="top"
        expand="lg"
        style={{ ...glass, margin: "18px", padding: "12px 20px" }}
      >
        <Container>
          <Navbar.Brand className="d-flex align-items-center fw-bold fs-3 text-white">
            <img
              src="/logo.png"  
              alt="Dharmadhwajam Logo"
              className="img-fluid"
              style={{
                width: "45px",
                height: "45px",
                objectFit: "contain",
                marginRight: "12px"
              }}
            />
            
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link className="text-light" href="#news">News</Nav.Link>
              <Nav.Link className="text-light" href="#posters">Posters</Nav.Link>
              <Nav.Link className="text-light" href="#articles">Articles</Nav.Link>
              <Nav.Link className="text-light" href="#videos">Videos</Nav.Link>
              <Button variant="light" className="ms-3 px-4 py-2 pulse">
                Download App
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* 🌈 HERO SECTION */}
      <Container style={{ paddingTop: "160px" }}>
        <Row className="align-items-center">
          <Col md={6} className="text-white">
            <h1 className="fw-bold display-4 mb-3">
              🌈 Stay Informed. Stay Empowered.
            </h1>
            <p className="lead mb-4">
              Beautiful, colourful and powerful news content at your fingertips.
            </p>
            <div className="d-flex gap-3">
              <Button variant="light" className="me-3 px-4 py-3 pulse">
                Get Started
              </Button>
              <Button variant="outline-light" className="px-4 py-3">
                Explore More
              </Button>
            </div>
          </Col>
          <Col md={6} className="d-flex justify-content-center align-items-center">
            <Image
              src="/hero.png"
              fluid
              rounded
              style={{ boxShadow: "0 15px 40px rgba(0,0,0,0.4)", height: "400px", objectFit: "cover" }}
              className="pulse"
            />
          </Col>
        </Row>
      </Container>

      {/* 🌈 SEARCH AND FILTER */}
      <Container className="py-4">
        <Row className="align-items-center mb-4">
          <Col md={8}>
            <div className="d-flex">
              <input
                type="text"
                className="form-control search-input me-3"
                placeholder="Search news, articles, posters..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ flex: 1 }}
              />
              <Button variant="light" className="px-4">
                <i className="fas fa-search"></i>
              </Button>
            </div>
          </Col>
          <Col md={4}>
            <div className="d-flex flex-wrap justify-content-end">
              {['all', 'politics', 'technology', 'health', 'environment', 'economy', 'sports'].map((cat) => (
                <Button
                  key={cat}
                  variant="light"
                  size="sm"
                  className={`category-btn mx-1 mb-2 ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </Button>
              ))}
            </div>
          </Col>
        </Row>
      </Container>

      {/* 🌈 NEWS */}
      <Container className="py-5">
        <h2 className="fw-bold text-white mb-4" id="news">
          📰 Latest News
        </h2>
        <Row className="g-4">
          {filteredNews.length > 0 ? (
            filteredNews.map((item) => (
              <Col md={6} lg={4} key={item.id}>
                <Card
                  style={{ ...glass, ...rainbowBorder }}
                  className="h-100 glow"
                  onMouseOver={(e) => Object.assign(e.currentTarget.style, hoverGlow)}
                  onMouseOut={(e) =>
                    Object.assign(e.currentTarget.style, {
                      ...glass,
                      ...rainbowBorder,
                    })
                  }
                >
                  <Card.Img
                    variant="top"
                    src={item.image}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <Badge bg="primary" className="text-uppercase">
                        {item.category}
                      </Badge>
                      <small className="text-muted">{item.date}</small>
                    </div>
                    <Card.Title className="text-white">{item.title}</Card.Title>
                    <Card.Text className="text-white flex-grow-1">
                      {item.summary}
                    </Card.Text>
                    <Button
                      variant="light"
                      className="mt-auto"
                      onClick={() => handleShowModal({ ...item, type: "news" })}
                    >
                      Read More
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <div className="text-center text-white py-5">
                <h4>No news found</h4>
                <p>Try changing your search or filter criteria</p>
              </div>
            </Col>
          )}
        </Row>
      </Container>

      {/* 🌈 POSTERS */}
      <Container className="py-5">
        <h2 className="fw-bold text-white mb-4" id="posters">
          🖼 Informative Posters
        </h2>
        <Row className="g-4">
          {filteredPosters.length > 0 ? (
            filteredPosters.map((p) => (
              <Col md={6} lg={4} key={p.id}>
                <Card style={{ ...glass, ...rainbowBorder }} className="h-100 glow">
                  <Card.Img
                    variant="top"
                    src={p.image}
                    style={{ height: '300px', objectFit: 'cover' }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="text-white">{p.title}</Card.Title>
                    <div className="mt-auto">
                      <Button
                        variant="light"
                        className="w-100"
                        onClick={() => handleShowModal({ ...p, type: "poster" })}
                      >
                        View Poster
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <div className="text-center text-white py-5">
                <h4>No posters found</h4>
                <p>Try changing your search or filter criteria</p>
              </div>
            </Col>
          )}
        </Row>
      </Container>

      {/* 🌈 ARTICLES */}
      <Container className="py-5">
        <h2 className="fw-bold text-white mb-4" id="articles">
          📘 Articles
        </h2>
        <Row className="g-4">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((a) => (
              <Col md={6} lg={4} key={a.id}>
                <Card style={{ ...glass, ...rainbowBorder }} className="h-100 glow">
                  <Card.Img
                    variant="top"
                    src={a.image}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="text-white">{a.title}</Card.Title>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <small className="text-info">{a.author}</small>
                      <small className="text-muted">{a.date}</small>
                    </div>
                    <Card.Text className="text-white flex-grow-1">
                      {a.excerpt}
                    </Card.Text>
                    <Button
                      variant="outline-light"
                      className="mt-auto"
                      onClick={() => handleShowModal({ ...a, type: "article" })}
                    >
                      Read Full Article
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <div className="text-center text-white py-5">
                <h4>No articles found</h4>
                <p>Try changing your search or filter criteria</p>
              </div>
            </Col>
          )}
        </Row>
      </Container>

      {/* 🌈 VIDEOS */}
      <Container className="py-5">
        <h2 className="fw-bold text-white mb-4" id="videos">
          🎥 Videos
        </h2>
        <Row className="g-4">
          {filteredVideos.length > 0 ? (
            filteredVideos.map((v) => (
              <Col md={6} lg={4} key={v.id}>
                <Card style={{ ...glass, ...rainbowBorder }} className="h-100 glow">
                  <div className="position-relative">
                    <Card.Img
                      variant="top"
                      src={v.thumbnail}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="position-absolute bottom-0 end-0 m-2 bg-dark bg-opacity-75 text-white px-2 py-1 rounded">
                      {v.duration}
                    </div>
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="text-white">{v.title}</Card.Title>
                    <div className="mt-auto">
                      <Button
                        variant="light"
                        className="w-100"
                        onClick={() => handleShowModal({ ...v, type: "video" })}
                      >
                        <i className="fas fa-play me-2"></i>Watch Now
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col>
              <div className="text-center text-white py-5">
                <h4>No videos found</h4>
                <p>Try changing your search or filter criteria</p>
              </div>
            </Col>
          )}
        </Row>
      </Container>

      {/* 🌈 FOOTER */}
      <footer className="py-4 text-center text-white">
        © 2025 Dharmadhwajam — All Rights Reserved.
      </footer>

      {/* 🌈 MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton className="bg-dark text-light">
          <Modal.Title>
            {modalContent.type === "news" && "News Details"}
            {modalContent.type === "poster" && "Poster Preview"}
            {modalContent.type === "article" && "Article Details"}
            {modalContent.type === "video" && "Video Preview"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="bg-dark text-light">
          {/* NEWS */}
          {modalContent.type === "news" && (
            <>
              <div className="text-center mb-3">
                <Image src={modalContent.image} fluid rounded />
              </div>
              <h4>{modalContent.title}</h4>
              <div className="d-flex justify-content-between mb-3">
                <Badge bg="primary">{modalContent.category}</Badge>
                <small>{modalContent.date}</small>
              </div>
              <p>{modalContent.summary}</p>
              <p>Full news content would appear here with more detailed information about the topic. This would include the full article with all relevant details, quotes, and analysis.</p>
            </>
          )}

          {/* POSTER */}
          {modalContent.type === "poster" && (
            <div className="text-center">
              <Image src={modalContent.image} fluid />
              <h4 className="mt-3">{modalContent.title}</h4>
            </div>
          )}

          {/* ARTICLE */}
          {modalContent.type === "article" && (
            <>
              <div className="text-center mb-3">
                <Image src={modalContent.image} fluid rounded />
              </div>
              <h4>{modalContent.title}</h4>
              <div className="d-flex justify-content-between mb-3">
                <span className="text-info">By {modalContent.author}</span>
                <small>{modalContent.date}</small>
              </div>
              <p>{modalContent.excerpt}</p>
              <p>Full article content would appear here with more detailed insights and analysis. This would include the complete article with all sections, references, and author notes.</p>
            </>
          )}

          {/* VIDEO */}
          {modalContent.type === "video" && (
            <>
              <div className="ratio ratio-16x9">
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="video"
                  allowFullScreen
                />
              </div>
              <h5 className="mt-3">{modalContent.title}</h5>
              <p>Duration: {modalContent.duration}</p>
              <p>This video provides detailed information about the topic. The full video would include all segments, interviews, and visual aids relevant to the subject matter.</p>
            </>
          )}
        </Modal.Body>

        <Modal.Footer className="bg-dark">
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button variant="primary">
            {modalContent.type === "video" ? "Watch Full Video" : "Read More"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default App;