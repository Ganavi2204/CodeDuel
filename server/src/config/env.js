
const PORT = Number(process.env.PORT || 3000);

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN;

const DATABASE_URL = process.env.DATABASE_URL;

// Validate PORT
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error("Invalid PORT configuration");
}

// Validate CLIENT_ORIGIN
if (!CLIENT_ORIGIN) {
  throw new Error("CLIENT_ORIGIN is missing in .env file");
}

// Export configuration
module.exports = {
  PORT,
  CLIENT_ORIGIN,
  DATABASE_URL,
};

