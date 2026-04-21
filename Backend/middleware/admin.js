export const adminOnly = (req, res, next) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({ msg: "Admin access only" });
    }
    next();
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};