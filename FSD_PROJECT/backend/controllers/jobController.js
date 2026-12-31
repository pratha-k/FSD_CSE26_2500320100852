// Placeholder job controllers for Parts 6-10

export const getJobs = async (_req, res) => {
  res.status(501).json({
    message: 'GET /api/jobs will query MongoDB in Parts 6-10.',
  });
};

export const getJobById = async (_req, res) => {
  res.status(501).json({
    message: 'GET /api/jobs/:id will query MongoDB in Parts 6-10.',
  });
};

export const createJob = async (_req, res) => {
  res.status(501).json({
    message: 'POST /api/jobs will create a job in MongoDB in Parts 6-10.',
  });
};

export const updateJob = async (_req, res) => {
  res.status(501).json({
    message: 'PUT /api/jobs/:id will update a job in MongoDB in Parts 6-10.',
  });
};

export const deleteJob = async (_req, res) => {
  res.status(501).json({
    message: 'DELETE /api/jobs/:id will remove a job from MongoDB in Parts 6-10.',
  });
};
