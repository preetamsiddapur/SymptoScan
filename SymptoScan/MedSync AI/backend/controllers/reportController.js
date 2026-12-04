// In-memory store (replace with MongoDB when connected)
let reports = [];
let nextId = 1;

const reportController = {
  // GET all reports
  getAllReports: (req, res) => {
    res.json({ success: true, data: reports, count: reports.length });
  },

  // GET report by ID
  getReportById: (req, res) => {
    const report = reports.find(r => r.id === parseInt(req.params.id));
    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found' });
    }
    res.json({ success: true, data: report });
  },

  // POST upload report
  uploadReport: (req, res) => {
    const { filename, patientName, reportType } = req.body;
    const report = {
      id: nextId++,
      filename: filename || 'Untitled Report',
      patientName: patientName || 'Anonymous',
      reportType: reportType || 'general',
      uploadedAt: new Date().toISOString(),
      analyses: []
    };
    reports.push(report);
    res.status(201).json({ success: true, data: report });
  },

  // POST analyze section
  analyzeSection: (req, res) => {
    const report = reports.find(r => r.id === parseInt(req.params.id));
    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found' });
    }
    const { question, section } = req.body;
    const analysis = {
      question,
      section,
      answer: 'AI analysis placeholder — connect to OpenAI/EdenAI for live responses.',
      analyzedAt: new Date().toISOString()
    };
    report.analyses.push(analysis);
    res.json({ success: true, data: analysis });
  },

  // DELETE report
  deleteReport: (req, res) => {
    const index = reports.findIndex(r => r.id === parseInt(req.params.id));
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Report not found' });
    }
    reports.splice(index, 1);
    res.json({ success: true, message: 'Report deleted' });
  }
};

module.exports = reportController;
