// In-memory store (replace with MongoDB when connected)
let sessions = [];
let nextId = 1;

const sessionController = {
  // GET all sessions
  getAllSessions: (req, res) => {
    res.json({ success: true, data: sessions, count: sessions.length });
  },

  // GET session by ID
  getSessionById: (req, res) => {
    const session = sessions.find(s => s.id === parseInt(req.params.id));
    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }
    res.json({ success: true, data: session });
  },

  // POST create session
  createSession: (req, res) => {
    const { title, notes, patientName } = req.body;
    const session = {
      id: nextId++,
      title: title || `Session ${new Date().toLocaleDateString()}`,
      notes: notes || [],
      patientName: patientName || 'Anonymous',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    sessions.push(session);
    res.status(201).json({ success: true, data: session });
  },

  // PUT update session
  updateSession: (req, res) => {
    const index = sessions.findIndex(s => s.id === parseInt(req.params.id));
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }
    sessions[index] = {
      ...sessions[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    res.json({ success: true, data: sessions[index] });
  },

  // DELETE session
  deleteSession: (req, res) => {
    const index = sessions.findIndex(s => s.id === parseInt(req.params.id));
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }
    sessions.splice(index, 1);
    res.json({ success: true, message: 'Session deleted' });
  }
};

module.exports = sessionController;
