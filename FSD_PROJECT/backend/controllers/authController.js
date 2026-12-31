// Placeholder auth controllers for Parts 6-10 (JWT + bcrypt + MongoDB integration)

export const registerUser = async (_req, res) => {
  res.status(501).json({
    message: 'Auth registration API will be connected to MongoDB in Parts 6-10.',
  });
};

export const loginUser = async (_req, res) => {
  res.status(501).json({
    message: 'Auth login API will be connected to MongoDB + JWT in Parts 6-10.',
  });
};

export const getCurrentUser = async (_req, res) => {
  res.status(501).json({
    message: 'Current user profile API will be implemented in Parts 6-10.',
  });
};
