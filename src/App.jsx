import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [activeTab, setActiveTab] = useState('timetable');
  const [user, setUser] = useState({ name: 'Student' });

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#1e293b', color: 'white', padding: '20px', borderRadius: '10px 10px 0 0' }}>
        <h1 style={{ margin: 0 }}>🎓 Misale's College</h1>
        <p style={{ margin: '5px 0 0', opacity: 0.8 }}>Your smart assistant for university life</p>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '10px', padding: '20px', backgroundColor: '#f1f5f9', flexWrap: 'wrap' }}>
        <button onClick={() => setActiveTab('timetable')} style={tabStyle(activeTab === 'timetable')}>📅 Timetable</button>
        <button onClick={() => setActiveTab('backpack')} style={tabStyle(activeTab === 'backpack')}>🎒 Digital Backpack</button>
        <button onClick={() => setActiveTab('resources')} style={tabStyle(activeTab === 'resources')}>📚 Resource Hub</button>
        <button onClick={() => setActiveTab('ai')} style={tabStyle(activeTab === 'ai')}>🤖 DeepSeek AI Assistant</button>
      </div>

      {/* Content Area */}
      <div style={{ padding: '20px' }}>
        {activeTab === 'timetable' && <Timetable />}
        {activeTab === 'backpack' && <DigitalBackpack />}
        {activeTab === 'resources' && <ResourceHub />}
        {activeTab === 'ai' && <DeepSeekAI />}
      </div>
    </div>
  );
}

// ========== 1. SMART TIMETABLE COMPONENT ==========
function Timetable() {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState({ name: '', day: '', time: '', room: '' });
  
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

  const addCourse = () => {
    if (newCourse.name && newCourse.day && newCourse.time) {
      setCourses([...courses, { ...newCourse, id: Date.now() }]);
      setNewCourse({ name: '', day: '', time: '', room: '' });
    }
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter(course => course.id !== id));
  };

  const getCourseForTime = (day, time) => {
    return courses.find(course => course.day === day && course.time === time);
  };

  return (
    <div>
      <h2>📅 Smart Timetable</h2>
      
      {/* Add Course Form */}
      <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
        <h3>Add New Course</h3>
        <div style={{ display: 'grid', gap: '10px', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <input 
            placeholder="Course Name (e.g., CSC 301)" 
            value={newCourse.name} 
            onChange={e => setNewCourse({...newCourse, name: e.target.value})}
            style={inputStyle}
          />
          <select value={newCourse.day} onChange={e => setNewCourse({...newCourse, day: e.target.value})} style={inputStyle}>
            <option value="">Select Day</option>
            {days.map(d => <option key={d}>{d}</option>)}
          </select>
          <select value={newCourse.time} onChange={e => setNewCourse({...newCourse, time: e.target.value})} style={inputStyle}>
            <option value="">Select Time</option>
            {timeSlots.map(t => <option key={t}>{t}</option>)}
          </select>
          <input 
            placeholder="Room Number" 
            value={newCourse.room} 
            onChange={e => setNewCourse({...newCourse, room: e.target.value})}
            style={inputStyle}
          />
          <button onClick={addCourse} style={{ ...buttonStyle, backgroundColor: '#22c55e' }}>+ Add Course</button>
        </div>
      </div>

      {/* Timetable Grid */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
          <thead>
            <tr>
              <th style={thStyle}>Time</th>
              {days.map(day => <th key={day} style={thStyle}>{day}</th>)}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map(time => (
              <tr key={time}>
                <td style={tdStyle}><strong>{time}</strong></td>
                {days.map(day => {
                  const course = getCourseForTime(day, time);
                  return (
                    <td key={`${day}-${time}`} style={{ ...tdStyle, backgroundColor: course ? '#dbeafe' : 'white' }}>
                      {course && (
                        <div>
                          <strong>{course.name}</strong>
                          {course.room && <div style={{ fontSize: '12px', color: '#666' }}>{course.room}</div>}
                          <button 
                            onClick={() => deleteCourse(course.id)}
                            style={{ fontSize: '10px', padding: '2px 5px', marginTop: '5px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
                          >Remove</button>
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <p style={{ marginTop: '20px', color: '#6b7280', textAlign: 'center', fontSize: '14px' }}>
        💡 Tip: Add your courses above to build your weekly schedule. Never miss a class!
      </p>
    </div>
  );
}

// ========== 2. DIGITAL BACKPACK COMPONENT ==========
function DigitalBackpack() {
  const [files, setFiles] = useState([]);
  const [newFile, setNewFile] = useState({ name: '', course: '', type: 'slide' });

  const addFile = () => {
    if (newFile.name && newFile.course) {
      setFiles([...files, { ...newFile, id: Date.now(), date: new Date().toLocaleDateString() }]);
      setNewFile({ name: '', course: '', type: 'slide' });
    }
  };

  const deleteFile = (id) => {
    setFiles(files.filter(file => file.id !== id));
  };

  return (
    <div>
      <h2>🎒 Digital Backpack</h2>
      <p style={{ color: '#666' }}>Store all your slides, assignments, and study materials in one place!</p>

      {/* Upload Form */}
      <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
        <h3>Upload New Material</h3>
        <div style={{ display: 'grid', gap: '10px', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <input 
            placeholder="File Name (e.g., Week1_Intro.pdf)" 
            value={newFile.name} 
            onChange={e => setNewFile({...newFile, name: e.target.value})}
            style={inputStyle}
          />
          <input 
            placeholder="Course Code (e.g., CSC 301)" 
            value={newFile.course} 
            onChange={e => setNewFile({...newFile, course: e.target.value})}
            style={inputStyle}
          />
          <select value={newFile.type} onChange={e => setNewFile({...newFile, type: e.target.value})} style={inputStyle}>
            <option value="slide">📊 Slide/Lecture Note</option>
            <option value="assignment">📝 Assignment</option>
            <option value="past">📄 Past Question</option>
            <option value="project">💻 Project Resource</option>
          </select>
          <button onClick={addFile} style={{ ...buttonStyle, backgroundColor: '#22c55e' }}>📤 Upload</button>
        </div>
      </div>

      {/* Files List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {files.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>No files yet. Upload your first material above! 📁</p>
        ) : (
          files.map(file => (
            <div key={file.id} style={{ background: 'white', padding: '15px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '24px' }}>{file.type === 'slide' ? '📊' : file.type === 'assignment' ? '📝' : file.type === 'past' ? '📄' : '💻'}</span>
                  <div>
                    <strong>{file.name}</strong>
                    <div style={{ fontSize: '12px', color: '#666' }}>{file.course} • Added: {file.date}</div>
                  </div>
                </div>
              </div>
              <button onClick={() => deleteFile(file.id)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}>Delete</button>
            </div>
          ))
        )}
      </div>

      <p style={{ marginTop: '20px', color: '#6b7280', textAlign: 'center', fontSize: '14px' }}>
        💡 Tip: Organize your materials by course. Everything is saved in your backpack!
      </p>
    </div>
  );
}

// ========== 3. RESOURCE HUB COMPONENT ==========
function ResourceHub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [resources, setResources] = useState([]);
  const [category, setCategory] = useState('all');

  const sampleResources = [
    { id: 1, title: "Introduction to Database Systems", type: "PDF", category: "academic", link: "#", author: "Dr. Mensah" },
    { id: 2, title: "Final Year Project Guide 2025", type: "Guide", category: "project", link: "#", author: "University Library" },
    { id: 3, title: "Web Development with React", type: "Video", category: "tutorial", link: "#", author: "Tech Hub" },
    { id: 4, title: "Research Methodology Template", type: "Template", category: "project", link: "#", author: "Graduate School" },
    { id: 5, title: "Data Structures & Algorithms", type: "PDF", category: "academic", link: "#", author: "Prof. Asante" },
    { id: 6, title: "How to Write a Literature Review", type: "Guide", category: "research", link: "#", author: "Academic Writing Center" },
  ];

  useEffect(() => {
    let filtered = sampleResources;
    if (searchQuery) {
      filtered = filtered.filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (category !== 'all') {
      filtered = filtered.filter(r => r.category === category);
    }
    setResources(filtered);
  }, [searchQuery, category]);

  return (
    <div>
      <h2>📚 Resource Hub</h2>
      <p style={{ color: '#666' }}>Find research papers, project guides, and study materials!</p>

      {/* Search and Filter */}
      <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
        <div style={{ display: 'grid', gap: '10px', gridTemplateColumns: '1fr auto' }}>
          <input 
            type="text"
            placeholder="🔍 Search for resources... (e.g., 'database', 'project guide')"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ ...inputStyle, padding: '12px' }}
          />
          <select value={category} onChange={e => setCategory(e.target.value)} style={inputStyle}>
            <option value="all">All Categories</option>
            <option value="academic">📖 Academic</option>
            <option value="project">💻 Projects</option>
            <option value="research">🔬 Research</option>
            <option value="tutorial">🎓 Tutorials</option>
          </select>
        </div>
      </div>

      {/* Resources List */}
      <div style={{ display: 'grid', gap: '15px' }}>
        {resources.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>No resources found. Try a different search!</p>
        ) : (
          resources.map(resource => (
            <div key={resource.id} style={{ background: 'white', padding: '15px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '20px' }}>{resource.type === 'PDF' ? '📄' : resource.type === 'Video' ? '🎥' : '📘'}</span>
                  <div>
                    <strong>{resource.title}</strong>
                    <div style={{ fontSize: '12px', color: '#666' }}>{resource.type} • {resource.author}</div>
                  </div>
                </div>
              </div>
              <button style={{ background: '#3b82f6', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>Access →</button>
            </div>
          ))
        )}
      </div>

      <p style={{ marginTop: '20px', color: '#6b7280', textAlign: 'center', fontSize: '14px' }}>
        💡 Tip: Use keywords like "project", "thesis", or your course code to find relevant resources!
      </p>
    </div>
  );
}

// ========== 4. DEEPSEEK AI ASSISTANT ==========
function DeepSeekAI() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversation, setConversation] = useState([]);

  // DeepSeek API configuration
  const DEEPSEEK_API_KEY = 'sk-YourDeepSeekAPIKeyHere'; // Get from platform.deepseek.com
  const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';

  const askDeepSeek = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer('');

    // Add user question to conversation
    const userMessage = { role: 'user', content: question, timestamp: new Date().toLocaleTimeString() };
    setConversation(prev => [...prev, userMessage]);

    try {
      // If you have an API key, this will work
      // For demo without API key, we'll simulate AI responses
      
      // Check if user has API key
      if (DEEPSEEK_API_KEY === 'sk-YourDeepSeekAPIKeyHere') {
        // Demo mode - intelligent responses based on keywords
        setTimeout(() => {
          let demoAnswer = generateDemoResponse(question);
          const aiMessage = { role: 'assistant', content: demoAnswer, timestamp: new Date().toLocaleTimeString() };
          setConversation(prev => [...prev, aiMessage]);
          setAnswer(demoAnswer);
          setLoading(false);
        }, 1000);
      } else {
        // Real API call
        const response = await axios.post(DEEPSEEK_API_URL, {
          model: "deepseek-chat",
          messages: [
            { role: "system", content: "You are Misale's College AI Assistant. You help Ghanaian university students with their studies, assignments, research, and projects. Be helpful, friendly, and educational." },
            { role: "user", content: question }
          ],
          temperature: 0.7,
          max_tokens: 1000
        }, {
          headers: {
            'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
            'Content-Type': 'application/json'
          }
        });

        const aiResponse = response.data.choices[0].message.content;
        const aiMessage = { role: 'assistant', content: aiResponse, timestamp: new Date().toLocaleTimeString() };
        setConversation(prev => [...prev, aiMessage]);
        setAnswer(aiResponse);
        setLoading(false);
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = "Sorry, I'm having trouble connecting. Please make sure you have added your DeepSeek API key. Get one for free at platform.deepseek.com";
      const aiMessage = { role: 'assistant', content: errorMessage, timestamp: new Date().toLocaleTimeString() };
      setConversation(prev => [...prev, aiMessage]);
      setAnswer(errorMessage);
      setLoading(false);
    }
  };

  const generateDemoResponse = (question) => {
    const q = question.toLowerCase();
    
    if (q.includes('research') || q.includes('project') || q.includes('thesis')) {
      return "🔬 **Research & Project Help**\n\nGreat question! Here are steps for your research project:\n\n1. **Choose a relevant topic** - Pick something you're passionate about\n2. **Literature review** - Use Google Scholar and your university library\n3. **Define methodology** - Qualitative, quantitative, or mixed methods\n4. **Collect data** - Surveys, interviews, or experiments\n5. **Analyze results** - Use tools like Excel, SPSS, or Python\n\nNeed help with a specific part? Ask me about proposals, literature reviews, or data analysis!";
    }
    
    if (q.includes('exam') || q.includes('study') || q.includes('prepare')) {
      return "📚 **Exam Preparation Tips**\n\nHere's how to study effectively:\n\n• **Create a study schedule** - Study 2-3 hours daily\n• **Practice past questions** - Available in Resource Hub\n• **Join study groups** - Collaborate with classmates\n• **Use active recall** - Quiz yourself, don't just re-read\n• **Take breaks** - 50 minutes study, 10 minutes rest\n\nWhat subject are you preparing for? I can give specific advice!";
    }
    
    if (q.includes('coding') || q.includes('programming') || q.includes('code')) {
      return "💻 **Programming Help**\n\nI'd love to help with coding! Here's a framework:\n\n1. **Understand the problem** - Break it down\n2. **Pseudocode first** - Plan before writing\n3. **Write small tests** - Verify each part works\n4. **Use documentation** - MDN, W3Schools, official docs\n5. **Debug systematically** - Print statements, console.log\n\nWhat language or concept are you working on? I can provide examples!";
    }
    
    if (q.includes('assignment') || q.includes('homework')) {
      return "📝 **Assignment Help**\n\nTo ace your assignment:\n\n• **Read instructions carefully** - Know what's asked\n• **Research thoroughly** - Use Resource Hub\n• **Create an outline** - Structure your answer\n• **Write and revise** - First draft, then improve\n• **Cite sources properly** - Avoid plagiarism\n\nWhat's your assignment about? I can guide you!";
    }
    
    if (q.includes('time') || q.includes('schedule')) {
      return "⏰ **Time Management Tips**\n\nUse the Timetable feature in this app! Here's how:\n\n1. **Add all your courses** to the timetable\n2. **Block study time** for each subject\n3. **Set deadlines** for assignments\n4. **Prioritize tasks** - Urgent vs important\n5. **Review weekly** - Adjust as needed\n\nConsistency beats intensity! Start small and build habits.";
    }
    
    return "🤖 **Misale's College AI Assistant**\n\nI'm here to help you with:\n\n• 📚 **Research & Projects** - Topic selection, methodology, writing\n• 📖 **Exam Preparation** - Study tips, past questions\n• 💻 **Programming Help** - Debugging, concepts, examples\n• 📝 **Assignments** - Structure, research, citations\n• ⏰ **Time Management** - Schedules, priorities\n\nWhat would you like help with today? Ask me anything about your studies!";
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      askDeepSeek();
    }
  };

  return (
    <div>
      <h2>🤖 DeepSeek AI Assistant</h2>
      <p style={{ color: '#666' }}>Your personal AI tutor for research, assignments, coding, and exam preparation!</p>

      {/* Features Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
        <div style={{ background: '#eff6ff', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
          <span style={{ fontSize: '30px' }}>📚</span>
          <div style={{ fontWeight: 'bold' }}>Research Help</div>
          <small>Literature reviews, methodology</small>
        </div>
        <div style={{ background: '#f0fdf4', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
          <span style={{ fontSize: '30px' }}>💻</span>
          <div style={{ fontWeight: 'bold' }}>Coding Tutor</div>
          <small>Debugging, concepts, examples</small>
        </div>
        <div style={{ background: '#fef3c7', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
          <span style={{ fontSize: '30px' }}>📝</span>
          <div style={{ fontWeight: 'bold' }}>Assignment Guide</div>
          <small>Structure, citations, editing</small>
        </div>
        <div style={{ background: '#fce7f3', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
          <span style={{ fontSize: '30px' }}>🎓</span>
          <div style={{ fontWeight: 'bold' }}>Exam Prep</div>
          <small>Study tips, past questions</small>
        </div>
      </div>

      {/* Chat Interface */}
      <div style={{ background: '#f8fafc', borderRadius: '10px', overflow: 'hidden' }}>
        {/* Chat Messages */}
        <div style={{ height: '400px', overflowY: 'auto', padding: '20px', background: 'white' }}>
          {conversation.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              <span style={{ fontSize: '50px' }}>🤖</span>
              <p>Ask me anything about your studies!</p>
              <p style={{ fontSize: '14px' }}>Try: "How do I start my research project?" or "Help me prepare for exams"</p>
            </div>
          ) : (
            conversation.map((msg, idx) => (
              <div key={idx} style={{ 
                marginBottom: '15px', 
                display: 'flex', 
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' 
              }}>
                <div style={{ 
                  maxWidth: '80%', 
                  padding: '12px 15px', 
                  borderRadius: '15px',
                  backgroundColor: msg.role === 'user' ? '#3b82f6' : '#f1f5f9',
                  color: msg.role === 'user' ? 'white' : '#1e293b'
                }}>
                  <div style={{ fontSize: '14px', whiteSpace: 'pre-wrap' }}>{msg.content}</div>
                  <div style={{ fontSize: '10px', marginTop: '5px', opacity: 0.7 }}>{msg.timestamp}</div>
                </div>
              </div>
            ))
          )}
          {loading && (
            <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '15px' }}>
              <div style={{ background: '#f1f5f9', padding: '12px 15px', borderRadius: '15px' }}>
                🤖 Thinking... <span style={{ display: 'inline-block', animation: 'pulse 1s infinite' }}>⚡</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div style={{ padding: '15px', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '10px' }}>
          <input 
            type="text"
            placeholder="Ask DeepSeek AI anything... (e.g., 'How do I write a research proposal?')"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{ flex: 1, padding: '12px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px' }}
            disabled={loading}
          />
          <button 
            onClick={askDeepSeek} 
            disabled={loading}
            style={{ 
              ...buttonStyle, 
              backgroundColor: '#3b82f6', 
              opacity: loading ? 0.5 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Sending...' : 'Send →'}
          </button>
        </div>
      </div>

      <p style={{ marginTop: '20px', color: '#6b7280', textAlign: 'center', fontSize: '12px' }}>
        💡 <strong>Get your FREE DeepSeek API key at platform.deepseek.com</strong> to unlock full AI capabilities!<br/>
        For now, the AI works in demo mode with smart responses.
      </p>
    </div>
  );
}

// ========== STYLES ==========
const tabStyle = (active) => ({
  padding: '10px 20px',
  backgroundColor: active ? '#3b82f6' : '#e2e8f0',
  color: active ? 'white' : '#1e293b',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: active ? 'bold' : 'normal',
  transition: 'all 0.3s'
});

const buttonStyle = {
  padding: '10px 20px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
  color: 'white'
};

const inputStyle = {
  padding: '10px',
  border: '1px solid #cbd5e1',
  borderRadius: '8px',
  fontSize: '14px'
};

const thStyle = {
  padding: '12px',
  border: '1px solid #e2e8f0',
  backgroundColor: '#f1f5f9',
  fontWeight: 'bold'
};

const tdStyle = {
  padding: '12px',
  border: '1px solid #e2e8f0',
  verticalAlign: 'top',
  minWidth: '120px'
};

export default App;