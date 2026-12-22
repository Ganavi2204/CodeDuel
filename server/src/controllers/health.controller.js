const prisma = require("../config/db");

const getHealth = async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      status: "ok",
      db: "up",
    });
  } catch (error) {
    res.status(503).json({
      status: "error",
      db: "down",
    });
  }
};

module.exports = { getHealth };